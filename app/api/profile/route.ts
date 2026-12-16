import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function PATCH(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });

  let body: unknown;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid JSON body." }, { status: 400 }); }
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid profile." }, { status: 400 });
  const input = body as Record<string, unknown>;
  if (typeof input.fullName !== "string" || typeof input.headline !== "string" || input.fullName.trim().length > 120 || input.headline.trim().length > 180) {
    return Response.json({ error: "Invalid profile values." }, { status: 400 });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return Response.json({ error: "Authentication required." }, { status: 401 });
  const { data, error } = await supabase.from("profiles").update({ full_name: input.fullName.trim(), headline: input.headline.trim() }).eq("id", user.id).select("full_name, headline, updated_at").single();
  if (error) return Response.json({ error: "Unable to update the profile." }, { status: 500 });
  return Response.json({ profile: data });
}
