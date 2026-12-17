import { getAuthenticatedContext } from "@/lib/ai/context";

const statuses = new Set(["not_started", "in_progress", "completed"]);

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  let status: unknown;
  try { status = (await request.json() as { status?: unknown }).status; }
  catch { return Response.json({ error: "Invalid JSON body." }, { status: 400 }); }
  if (typeof status !== "string" || !statuses.has(status)) return Response.json({ error: "Invalid roadmap status." }, { status: 400 });
  const { id } = await params;
  const { data, error } = await auth.supabase.from("roadmap_items").update({ status }).eq("id", id).select("*").single();
  if (error || !data) return Response.json({ error: "Unable to update this roadmap step." }, { status: 404 });
  return Response.json({ item: data });
}

