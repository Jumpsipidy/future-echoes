import { createServerFn } from "@tanstack/react-start";
import { generateText, Output } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const InputSchema = z.object({
  decision: z.string().trim().min(1, "Please enter a decision.").max(500, "Keep it under 500 characters."),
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
    const key = process.env.LOVABLE_API_KEY;
    if (!key) {
      throw new Error("AI is not configured. Please try again later.");
    }

    const gateway = createLovableAiGatewayProvider(key);

    try {
      const { experimental_output } = await generateText({
        model: gateway("google/gemini-3-flash-preview"),
        system: SYSTEM_PROMPT,
        prompt: `Decision to reflect on:\n"${data.decision}"`,
        experimental_output: Output.object({ schema: ReflectionSchema }),
      });
      return experimental_output;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes("429")) {
        throw new Error("Too many requests, try again shortly.");
      }
      if (message.includes("402")) {
        throw new Error("AI credits exhausted — add credits in workspace billing.");
      }
      throw new Error("Reflection failed. Please try again.");
    }
  });
