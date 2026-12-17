import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getAuthenticatedContext() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: Response.json({ error: "Supabase is not configured." }, { status: 503 }) } as const;
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { error: Response.json({ error: "Authentication required." }, { status: 401 }) } as const;
  return { supabase, user } as const;
}

export async function getCareerContext(supabase: NonNullable<Awaited<ReturnType<typeof createServerSupabaseClient>>>, userId: string) {
  const { data: analysis } = await supabase
    .from("career_analyses")
    .select("id, resume_profile, job_requirements, match_score, strengths, skill_gaps, recommendations")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return analysis ?? {};
}

export function parsePrompt(value: unknown, max = 20_000) {
  if (!value || typeof value !== "object") return null;
  const prompt = (value as Record<string, unknown>).prompt;
  if (typeof prompt !== "string" || !prompt.trim()) return null;
  return prompt.trim().slice(0, max);
}

export async function interactionRateLimited(
  supabase: NonNullable<Awaited<ReturnType<typeof createServerSupabaseClient>>>,
  userId: string,
) {
  const since = new Date(Date.now() - 60_000).toISOString();
  const { count } = await supabase.from("ai_interactions").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", since);
  return (count ?? 0) >= 8;
}
