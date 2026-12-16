import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { CreateTargetJobInput } from "@/lib/data/contracts";

function isCreateTargetJobInput(value: unknown): value is CreateTargetJobInput {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.title === "string" && candidate.title.trim().length > 0
    && typeof candidate.company === "string" && candidate.company.trim().length > 0
    && typeof candidate.description === "string" && candidate.description.trim().length >= 50;
}

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!isCreateTargetJobInput(body)) {
    return Response.json({ error: "Title, company, and a complete job description are required." }, { status: 400 });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const { data, error } = await supabase
    .from("target_jobs")
    .insert({
      user_id: user.id,
      title: body.title.trim(),
      company: body.company.trim(),
      description: body.description.trim(),
    })
    .select("id, title, company, description, created_at, updated_at")
    .single();

  if (error) return Response.json({ error: "Unable to save the target job." }, { status: 500 });
  return Response.json({ targetJob: data }, { status: 201 });
}
