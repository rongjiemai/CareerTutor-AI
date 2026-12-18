import { getAuthenticatedContext, getCareerContext, interactionRateLimited, parsePrompt } from "@/lib/ai/context";
import { createDemoResumeCoaching } from "@/lib/ai/demo";
import { coachResume } from "@/lib/ai/modules";
import { shouldUseDemoFallback } from "@/lib/ai/openai";

export async function POST(request: Request) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  if (await interactionRateLimited(auth.supabase, auth.user.id)) return Response.json({ error: "Too many AI requests. Please wait one minute." }, { status: 429 });
  const prompt = parsePrompt(await request.json().catch(() => null));
  if (!prompt) return Response.json({ error: "Paste a resume bullet or describe what you want to improve." }, { status: 400 });
  try {
    const context = await getCareerContext(auth.supabase, auth.user.id);
    let mode: "ai" | "demo" = "ai";
    let response;
    try {
      response = await coachResume(prompt, context);
    } catch (error) {
      if (!shouldUseDemoFallback(error)) throw error;
      response = createDemoResumeCoaching(prompt);
      mode = "demo";
    }
    await auth.supabase.from("ai_interactions").insert({ user_id: auth.user.id, kind: "resume_coach", prompt, response: { text: response }, context });
    return Response.json({ response, mode });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Resume coaching failed." }, { status: 500 });
  }
}
