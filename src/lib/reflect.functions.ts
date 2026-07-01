import { createServerFn } from "@tanstack/react-start";
import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";
import { z } from "zod";

export const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "llama-3.2-90b-vision-preview",
  "llama-3.2-11b-vision-preview",
  "llama3-70b-8192",
  "llama3-8b-8192",
  "mixtral-8x7b-32768",
  "gemma2-9b-it",
  "deepseek-r1-distill-llama-70b",
  "qwen-2.5-32b",
  "qwen-2.5-coder-32b",
] as const;

export const DEFAULT_MODEL = "llama-3.3-70b-versatile";

const InputSchema = z.object({
  decision: z.string().trim().min(1, "Please enter a decision.").max(500, "Keep it under 500 characters."),
  model: z.string().trim().min(1).max(100).optional(),
});

const ReflectionSchema = z.object({
  ai: z.string(),
  human: z.string(),
  future: z.string(),
  dependenceScore: z.enum(["Low", "Medium", "High"]),
});

export type Reflection = z.infer<typeof ReflectionSchema>;

const SYSTEM_PROMPT = `You are the "AI Decision Mirror" — a thoughtful reflection tool that shows three perspectives on any decision.

For the user's decision, produce exactly:
- ai: helpful, balanced, practical AI-style advice (2–5 sentences).
- human: how a thoughtful real person would reason about it, emphasizing responsibility and common sense without relying on AI (2–5 sentences).
- future: realistic long-term consequences if AI becomes heavily involved in this type of decision. Reflective, not alarmist (2–5 sentences).
- dependenceScore: "Low" | "Medium" | "High" — how much the decision itself leans on AI dependence.

Tone: clear, calm, slightly philosophical, easy to understand. Each field 2–5 sentences. No markdown, no headings, no emojis.`;

export const reflectOnDecision = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }): Promise<Reflection> => {
    const key = process.env.GROQ_API_KEY;
    if (!key) {
      throw new Error("Groq API key is not configured.");
    }

    const groq = createGroq({ apiKey: key });
    const modelId = data.model?.trim() || DEFAULT_MODEL;

    try {
      const { text } = await generateText({
        model: groq(modelId),
        system: SYSTEM_PROMPT,
        prompt: `Decision to reflect on:\n"${data.decision}"\n\nRespond with ONLY a JSON object matching this shape (no markdown, no code fences):\n{"ai": string, "human": string, "future": string, "dependenceScore": "Low" | "Medium" | "High"}`,
      });
      const parsed = extractJson(text);
      return ReflectionSchema.parse(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("reflectOnDecision failed:", message);
      if (message.includes("429")) {
        throw new Error("Too many requests, try again shortly.");
      }
      if (message.includes("401") || message.includes("invalid_api_key")) {
        throw new Error("Invalid Groq API key. Please update it.");
      }
      if (message.includes("model") && (message.includes("not found") || message.includes("decommissioned") || message.includes("does not exist"))) {
        throw new Error(`Model "${modelId}" isn't available. Pick another in dev mode.`);
      }
      throw new Error("Reflection failed. Please try again.");
    }
  });

function extractJson(text: string): unknown {
  const cleaned = text.replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end !== -1) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Model did not return JSON");
  }
}
