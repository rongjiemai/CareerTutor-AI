import { createServerSupabaseClient } from "@/lib/supabase/server";

type ResumePayload = { fileName?: unknown; storagePath?: unknown };

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });

  let body: ResumePayload;
  try { body = await request.json() as ResumePayload; }
  catch { return Response.json({ error: "Invalid JSON body." }, { status: 400 }); }

  if (typeof body.fileName !== "string" || !body.fileName.trim() || typeof body.storagePath !== "string" || !body.storagePath.trim()) {
    return Response.json({ error: "File name and storage path are required." }, { status: 400 });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return Response.json({ error: "Authentication required." }, { status: 401 });
  if (!body.storagePath.startsWith(`${user.id}/`)) return Response.json({ error: "Invalid storage path." }, { status: 403 });

  const { data, error } = await supabase.from("resumes").insert({
    user_id: user.id,
    file_name: body.fileName.trim(),
    storage_path: body.storagePath,
    status: "uploaded",
  }).select("id, file_name, storage_path, status, created_at, updated_at").single();

  if (error) return Response.json({ error: "Unable to save the resume record." }, { status: 500 });
  return Response.json({ resume: data }, { status: 201 });
}
