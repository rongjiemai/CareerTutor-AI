import { getAuthenticatedContext, getCareerContext, interactionRateLimited, parsePrompt } from "@/lib/ai/context";
import { createDemoTutorLesson } from "@/lib/ai/demo";
import { tutorAgent } from "@/lib/ai/modules";
import { shouldUseDemoFallback } from "@/lib/ai/openai";

export async function POST(request: Request) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  if (await interactionRateLimited(auth.supabase, auth.user.id)) return Response.json({ error: "Too many AI requests. Please wait one minute." }, { status: 429 });
  const prompt = parsePrompt(await request.json().catch(() => null), 8_000);
  if (!prompt) return Response.json({ error: "Enter a skill or question." }, { status: 400 });
  try {
    const context = await getCareerContext(auth.supabase, auth.user.id);
    let mode: "ai" | "demo" = "ai";
    let response;
    try {
      response = await tutorAgent.teach(prompt, ((context as { resume_profile?: unknown }).resume_profile ?? {}) as never);
    } catch (error) {
      if (!shouldUseDemoFallback(error)) throw error;
      response = createDemoTutorLesson(prompt);
      mode = "demo";
    }
    await auth.supabase.from("ai_interactions").insert({ user_id: auth.user.id, kind: "tutor", prompt, response, context });
    return Response.json({ response, mode });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Tutor request failed." }, { status: 500 });
  }
}
