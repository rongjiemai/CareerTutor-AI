import { getAuthenticatedContext, getCareerContext, interactionRateLimited, parsePrompt } from "@/lib/ai/context";
import { prepareInterview } from "@/lib/ai/modules";

export async function POST(request: Request) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  if (await interactionRateLimited(auth.supabase, auth.user.id)) return Response.json({ error: "Too many AI requests. Please wait one minute." }, { status: 429 });
  const prompt = parsePrompt(await request.json().catch(() => null), 12_000);
  if (!prompt) return Response.json({ error: "Choose a topic or paste an answer to review." }, { status: 400 });
  try {
    const context = await getCareerContext(auth.supabase, auth.user.id);
    const response = await prepareInterview(prompt, context);
    await auth.supabase.from("ai_interactions").insert({ user_id: auth.user.id, kind: "interview", prompt, response, context });
    return Response.json({ response });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Interview preparation failed." }, { status: 500 });
  }
}
