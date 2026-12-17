import { getAuthenticatedContext, getCareerContext, interactionRateLimited, parsePrompt } from "@/lib/ai/context";
import { tutorAgent } from "@/lib/ai/modules";

export async function POST(request: Request) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  if (await interactionRateLimited(auth.supabase, auth.user.id)) return Response.json({ error: "Too many AI requests. Please wait one minute." }, { status: 429 });
  const prompt = parsePrompt(await request.json().catch(() => null), 8_000);
  if (!prompt) return Response.json({ error: "Enter a skill or question." }, { status: 400 });
  try {
    const context = await getCareerContext(auth.supabase, auth.user.id);
    const response = await tutorAgent.teach(prompt, ((context as { resume_profile?: unknown }).resume_profile ?? {}) as never);
    await auth.supabase.from("ai_interactions").insert({ user_id: auth.user.id, kind: "tutor", prompt, response, context });
    return Response.json({ response });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Tutor request failed." }, { status: 500 });
  }
}
