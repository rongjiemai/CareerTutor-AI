import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  let firstName = "there";
  let hasResume = false;
  let hasTargetJob = false;
  let analysis: { id: string; match_score: number | null; skill_gaps: unknown } | null = null;
  let roadmapItems: { status: string }[] = [];

  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const [profileResult, resumeResult, jobResult, analysisResult] = await Promise.all([
        supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
        supabase.from("resumes").select("id").eq("user_id", user.id).limit(1).maybeSingle(),
        supabase.from("target_jobs").select("id").eq("user_id", user.id).limit(1).maybeSingle(),
        supabase.from("career_analyses").select("id, match_score, skill_gaps").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
      ]);
      const fullName = profileResult.data?.full_name ?? user.user_metadata.full_name;
      firstName = typeof fullName === "string" && fullName.trim() ? fullName.trim().split(/\s+/)[0] : "there";
      hasResume = Boolean(resumeResult.data);
      hasTargetJob = Boolean(jobResult.data);
      analysis = analysisResult.data;
      if (analysis) {
        const { data: roadmap } = await supabase.from("roadmaps").select("id").eq("career_analysis_id", analysis.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
        if (roadmap) roadmapItems = (await supabase.from("roadmap_items").select("status").eq("roadmap_id", roadmap.id)).data ?? [];
      }
    }
  }

  const score = analysis?.match_score ?? null;
  const gaps = Array.isArray(analysis?.skill_gaps) ? (analysis.skill_gaps as { skill?: string; status?: string }[]).filter((gap) => gap.status !== "strong").slice(0, 3) : [];
  const completed = roadmapItems.filter((item) => item.status === "completed").length;

  return <div className="mx-auto max-w-6xl">
    <section className="relative overflow-hidden rounded-[28px] bg-[#080c1a] p-7 text-white shadow-[0_24px_70px_rgba(27,38,86,.16)] sm:p-9">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-cyan-400/15 blur-[70px]" />
      <div className="relative flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-black uppercase tracking-[.18em] text-cyan-300">Your career intelligence</p><h1 className="mt-3 text-3xl font-black tracking-[-.04em] sm:text-5xl">Welcome, {firstName}.</h1><p className="mt-3 max-w-xl text-slate-400">Turn your next career goal into visible evidence, one focused move at a time.</p></div>
        <Link href="/dashboard/analysis" className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-cyan-300/15 bg-cyan-300/[.07] px-4 py-3 text-sm font-black"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-300 to-violet-400 text-[#07101c]">{score === null ? "—" : score}</span>{score === null ? "Run readiness scan" : "Career match"} ↗</Link>
      </div>
    </section>

    <div className="mt-6 grid gap-5 lg:grid-cols-3">
      <SetupCard number="01" title="Add your resume" description="Upload your latest PDF or DOCX so we can map your skills and experience." href="/dashboard/resume" action={hasResume ? "View resume" : "Upload resume"} status={hasResume ? "Added" : "Not started"} />
      <SetupCard number="02" title="Choose a target job" description="Paste a role you want and we’ll identify its most important requirements." href="/dashboard/target-jobs" action={hasTargetJob ? "View target jobs" : "Add target job"} status={hasTargetJob ? "Added" : "Not started"} />
      <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#5865f2] to-[#22b8d3] p-6 text-white shadow-[0_20px_45px_rgba(88,101,242,.2)]"><div className="absolute -bottom-16 -right-12 h-40 w-40 rounded-full border-[24px] border-white/10" /><div className="relative flex items-center justify-between"><p className="text-xs font-black uppercase tracking-[.14em]">Readiness signal</p><span className="rounded-full bg-[#07101c]/80 px-2.5 py-1 text-[10px] font-black uppercase text-cyan-300">{score === null ? "Waiting" : "Live"}</span></div><div className="relative mt-7 flex items-end gap-2"><span className="text-6xl font-black tracking-[-.06em]">{score === null ? "—" : score}</span>{score !== null && <span className="mb-2 text-sm font-black">/ 100</span>}</div><p className="relative mt-4 text-sm leading-6 text-white/75">{score !== null ? <Link href="/dashboard/analysis" className="font-black text-white">Open full evidence report ↗</Link> : hasResume && hasTargetJob ? <Link href="/dashboard/analysis" className="font-black text-white">Run career analysis ↗</Link> : "Add your resume and target role to unlock your score."}</p></div>
    </div>

    <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
      <section className="card p-6 sm:p-7"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#5865f2]">Learning path</p><h2 className="mt-2 text-2xl font-black tracking-tight">Your roadmap</h2><p className="mt-1 text-sm text-[#64748b]">A plan built around the gaps with the biggest impact.</p></div><span className="rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-black text-[#5865f2]">{roadmapItems.length ? `${completed}/${roadmapItems.length} complete` : "Waiting"}</span></div><div className="mt-7 flex min-h-40 items-center gap-5 rounded-[20px] border border-dashed border-[#cfd8ea] bg-[#f7f9fd] p-6"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#5865f2] to-[#22d3ee] text-2xl text-white">↗</span><div><p className="font-black">{roadmapItems.length ? "Your learning path is ready" : "Your path will appear here"}</p><p className="mt-1 text-sm leading-6 text-[#64748b]">{roadmapItems.length ? <Link href="/dashboard/roadmap" className="font-black text-[#5865f2]">Continue roadmap →</Link> : "We’ll prioritize skills by impact, effort, and proof."}</p></div></div></section>
      <section className="card p-6 sm:p-7"><p className="text-xs font-black uppercase tracking-[.14em] text-[#665be4]">Signal gaps</p><h2 className="mt-2 text-2xl font-black tracking-tight">What’s holding you back</h2><div className="mt-6 space-y-3">{(gaps.length ? gaps.map((gap) => gap.skill || "Evidence gap") : ["Technical proof","Project evidence","Interview readiness"]).map((item,index)=><div key={item} className="flex items-center gap-3 rounded-2xl border border-[#e0e2da] bg-[#f8f7f2] p-3 text-sm font-extrabold text-[#62695f]"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ffddc8] text-[10px] font-black text-[#9a4b25]">0{index + 1}</span>{item}</div>)}</div></section>
    </div>
  </div>;
}

function SetupCard({ number, title, description, href, action, status }: { number: string; title: string; description: string; href: string; action: string; status: string }) {
  const complete = status === "Added";
  return <div className="card group p-6 transition hover:-translate-y-0.5"><div className="flex items-center justify-between"><span className="text-xs font-black tracking-[.14em] text-[#9a9f96]">{number}</span><span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${complete ? "bg-[#dff6e9] text-[#167759]" : "bg-[#fff0d2] text-[#8a6100]"}`}>{status}</span></div><span className="mt-6 grid h-11 w-11 place-items-center rounded-2xl bg-[#eeebff] text-lg font-black text-[#665be4]">{complete ? "✓" : "+"}</span><h2 className="mt-5 text-xl font-black">{title}</h2><p className="mt-2 min-h-12 text-sm leading-6 text-[#697067]">{description}</p><Link href={href} className="mt-5 inline-flex text-sm font-black text-[#665be4]">{action} ↗</Link></div>;
}
