import { buildAiSummary } from "./analytics";
import { getFallbackAnswer } from "./fallbackChat";
import type { PropertyRecord } from "../types/property";

type GeminiPart = { text?: string };
type GeminiError = {
  error?: {
    message?: string;
    status?: string;
  };
};

const getGeminiApiKey = () => import.meta.env.VITE_GEMINI_API_KEY?.trim();
const GEMINI_MODELS = ["gemini-2.0-flash", "gemini-flash-latest", "gemini-2.5-flash"];

export const hasGeminiKey = () => Boolean(getGeminiApiKey());

export async function askGemini(question: string, data: PropertyRecord[]) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return getFallbackAnswer(question, data);

  const prompt = `You are a data assistant for the UPYOG Property Tax Analytics Dashboard.
Answer only using the analytics summary provided below.
Do not invent data.
Keep answers concise and include numbers.
When relevant, show simple comparison logic.
If the question cannot be answered from the summary, say so.

Analytics summary:
${JSON.stringify(buildAiSummary(data), null, 2)}

User question:
${question}

Return a natural language answer.`;

  try {
    let lastError = "Gemini request failed";

    for (const model of GEMINI_MODELS) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      });

      if (!response.ok) {
        const errorJson = (await response.json().catch(() => null)) as GeminiError | null;
        lastError = errorJson?.error?.message ?? `Gemini request failed with status ${response.status}`;
        continue;
      }

      const json = await response.json();
      const text = json.candidates?.[0]?.content?.parts
        ?.map((part: GeminiPart) => part.text ?? "")
        .join("")
        .trim();
      return text || getFallbackAnswer(question, data);
    }

    throw new Error(lastError);
  } catch {
    return `${getFallbackAnswer(question, data)}\n\nGemini is unavailable, so this answer used local analytics mode.`;
  }
}
