import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { z } from "zod";

let client: OpenAI | null = null;

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("AI is not configured. Add OPENAI_API_KEY to the server environment.");
  }
  client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client;
}

const model = () => process.env.OPENAI_MODEL || "gpt-4o-mini";

export async function structuredOutput<T extends z.ZodType>(
  schema: T,
  name: string,
  system: string,
  user: string,
): Promise<z.infer<T>> {
  const response = await getClient().responses.parse({
    model: model(),
    input: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    text: { format: zodTextFormat(schema, name) },
  });

  if (!response.output_parsed) throw new Error("The AI response was incomplete or refused.");
  return schema.parse(response.output_parsed);
}

export async function textOutput(system: string, user: string) {
  const response = await getClient().responses.create({
    model: model(),
    input: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });
  if (!response.output_text) throw new Error("The AI response was empty or refused.");
  return response.output_text;
}

