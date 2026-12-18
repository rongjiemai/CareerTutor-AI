import { getAuthenticatedContext } from "@/lib/ai/context";
import { createDemoCareerAnalysis } from "@/lib/ai/demo";
import { jobAnalyzer, matchScoreCalculator, resumeAnalyzer, roadmapGenerator, skillGapAnalyzer } from "@/lib/ai/modules";
import { shouldUseDemoFallback } from "@/lib/ai/openai";
import { extractResumeText } from "@/lib/resume/extract";

async function loadLatest(supabase: NonNullable<Awaited<ReturnType<typeof import("@/lib/supabase/server").createServerSupabaseClient>>>, userId: string) {
  const { data: analysis } = await supabase
    .from("career_analyses")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!analysis) return null;

  const { data: roadmap } = await supabase
    .from("roadmaps")
    .select("*")
    .eq("career_analysis_id", analysis.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const { data: items } = roadmap
    ? await supabase.from("roadmap_items").select("*").eq("roadmap_id", roadmap.id).order("position")
    : { data: [] };
  return { analysis, roadmap, items: items ?? [] };
}

export async function GET() {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  return Response.json({ result: await loadLatest(auth.supabase, auth.user.id) });
}

export async function POST(request: Request) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  const { supabase, user } = auth;

  const oneHourAgo = new Date(Date.now() - 3_600_000).toISOString();
  const { count: recentAnalyses } = await supabase.from("career_analyses").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", oneHourAgo);
  if ((recentAnalyses ?? 0) >= 3) return Response.json({ error: "Analysis limit reached. Try again in an hour." }, { status: 429 });

  let hoursPerWeek = 8;
  try {
    const body = await request.json() as { hoursPerWeek?: unknown };
    if (typeof body.hoursPerWeek === "number") hoursPerWeek = Math.min(40, Math.max(1, Math.round(body.hoursPerWeek)));
  } catch { /* default is intentional */ }

  const [{ data: resume }, { data: job }] = await Promise.all([
    supabase.from("resumes").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("target_jobs").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  if (!resume || !job) return Response.json({ error: "Upload a resume and save a target job first." }, { status: 400 });

  try {
    await supabase.from("resumes").update({ status: "processing" }).eq("id", resume.id);
    let profile = resume.parsed_content;
    let resumeText = profile && typeof profile === "object" ? JSON.stringify(profile) : "";
    if (!profile || typeof profile !== "object") {
      const { data: file, error: downloadError } = await supabase.storage.from("resumes").download(resume.storage_path);
      if (downloadError || !file) throw new Error("Unable to read the uploaded resume.");
      resumeText = await extractResumeText(resume.file_name, await file.arrayBuffer());
      if (resumeText.trim().length < 50) throw new Error("The resume did not contain enough readable text.");
    }

    let mode: "ai" | "demo" = "ai";
    let requirements;
    let gaps;
    let score;
    let steps;
    try {
      profile = profile && typeof profile === "object" ? profile : await resumeAnalyzer.analyze(resumeText);
      requirements = job.parsed_requirements && typeof job.parsed_requirements === "object"
        ? job.parsed_requirements
        : await jobAnalyzer.analyze(job.description);
      gaps = await skillGapAnalyzer.analyze(profile as never, requirements as never);
      [score, steps] = await Promise.all([
        matchScoreCalculator.calculate(profile as never, requirements as never, gaps),
        roadmapGenerator.generate(gaps, hoursPerWeek),
      ]);
    } catch (error) {
      if (!shouldUseDemoFallback(error)) throw error;
      const demo = createDemoCareerAnalysis(resumeText, { title: job.title, description: job.description }, hoursPerWeek);
      ({ profile, requirements, gaps, score, steps } = demo);
      mode = "demo";
    }

    await Promise.all([
      supabase.from("resumes").update({ status: "ready", parsed_content: profile }).eq("id", resume.id),
      supabase.from("target_jobs").update({ parsed_requirements: requirements }).eq("id", job.id),
    ]);

    const { data: analysis, error: analysisError } = await supabase.from("career_analyses").insert({
      user_id: user.id,
      resume_id: resume.id,
      target_job_id: job.id,
      match_score: score.overall,
      strengths: score.strengths,
      skill_gaps: gaps,
      recommendations: score.recommendations,
      resume_profile: profile,
      job_requirements: requirements,
      score_dimensions: score.dimensions,
      rationale: score.rationale,
    }).select("*").single();
    if (analysisError || !analysis) throw new Error("Unable to save the analysis.");

    const { data: roadmap, error: roadmapError } = await supabase.from("roadmaps").insert({
      user_id: user.id,
      career_analysis_id: analysis.id,
      title: `${job.title} readiness roadmap`,
      status: "active",
    }).select("*").single();
    if (roadmapError || !roadmap) throw new Error("Unable to save the roadmap.");

    const { data: items, error: itemsError } = await supabase.from("roadmap_items").insert(steps.map((step, index) => ({
      roadmap_id: roadmap.id,
      title: step.title,
      skill: step.skill,
      position: index + 1,
      status: "not_started",
      estimated_hours: step.estimatedHours,
      outcome: step.outcome,
      evidence_required: step.evidenceRequired,
    }))).select("*");
    if (itemsError) throw new Error("Unable to save roadmap steps.");

    return Response.json({ result: { analysis, roadmap, items: items ?? [] }, mode }, { status: 201 });
  } catch (error) {
    await supabase.from("resumes").update({ status: "error" }).eq("id", resume.id);
    const message = error instanceof Error ? error.message : "Career analysis failed.";
    return Response.json({ error: message }, { status: message.includes("OPENAI_API_KEY") || message.includes("not configured") ? 503 : 500 });
  }
}
