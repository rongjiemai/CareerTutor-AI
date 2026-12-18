import { getAuthenticatedContext, getCareerContext, interactionRateLimited, parsePrompt } from "@/lib/ai/context";
import { createDemoInterviewPractice } from "@/lib/ai/demo";
import { prepareInterview } from "@/lib/ai/modules";
import { shouldUseDemoFallback } from "@/lib/ai/openai";

export async function POST(request: Request) {
  const auth = await getAuthenticatedContext();
  if ("error" in auth) return auth.error;
  if (await interactionRateLimited(auth.supabase, auth.user.id)) return Response.json({ error: "Too many AI requests. Please wait one minute." }, { status: 429 });
  const prompt = parsePrompt(await request.json().catch(() => null), 12_000);
  if (!prompt) return Response.json({ error: "Choose a topic or paste an answer to review." }, { status: 400 });
  try {
    const context = await getCareerContext(auth.supabase, auth.user.id);
    let mode: "ai" | "demo" = "ai";
    let response;
    try {
      response = await prepareInterview(prompt, context);
    } catch (error) {
      if (!shouldUseDemoFallback(error)) throw error;
      response = createDemoInterviewPractice(prompt);
      mode = "demo";
    }
    await auth.supabase.from("ai_interactions").insert({ user_id: auth.user.id, kind: "interview", prompt, response, context });
    return Response.json({ response, mode });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Interview preparation failed." }, { status: 500 });
  }
}
