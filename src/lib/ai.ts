import { buildAiSummary } from "./analytics";
import { getFallbackAnswer } from "./fallbackChat";
import { formatINR, formatNumber, formatPercent } from "./formatters";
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

const roundPercent = (value: number) => Number(value.toFixed(2));

function buildFormattedAiSummary(data: PropertyRecord[]) {
  const summary = buildAiSummary(data);

  return {
    scope: summary.scope,
    totalRecords: formatNumber(summary.totalRecords),
    globalTotals: {
      statusCounts: {
        Approved: formatNumber(summary.globalTotals.statusCounts.Approved),
        Rejected: formatNumber(summary.globalTotals.statusCounts.Rejected),
        Pending: formatNumber(summary.globalTotals.statusCounts.Pending),
      },
      annualTax: formatINR(summary.globalTotals.annualTax),
      collection: formatINR(summary.globalTotals.collection),
      collectionEfficiency: formatPercent(roundPercent(summary.globalTotals.collectionEfficiency)),
    },
    cities: summary.cities.map((city) => ({
      city: city.city,
      registrations: formatNumber(city.registrations),
      approved: formatNumber(city.approved),
      rejected: formatNumber(city.rejected),
      pending: formatNumber(city.pending),
      annualTax: formatINR(city.annualTax),
      collection: formatINR(city.collection),
      approvalRate: formatPercent(roundPercent(city.approvalRate)),
      collectionEfficiency: formatPercent(roundPercent(city.collectionEfficiency)),
    })),
    topCollectorCity: {
      city: summary.topCollectorCity.city,
      registrations: formatNumber(summary.topCollectorCity.registrations),
      collection: formatINR(summary.topCollectorCity.collection),
      approvalRate: formatPercent(roundPercent(summary.topCollectorCity.approvalRate)),
    },
    mostPendingCity: {
      city: summary.mostPendingCity.city,
      pending: formatNumber(summary.mostPendingCity.pending),
      registrations: formatNumber(summary.mostPendingCity.registrations),
    },
    propertyTypeDistributionAllCities: summary.propertyTypeDistributionAllCities.map((item) => ({
      name: item.name,
      value: formatNumber(item.value),
    })),
  };
}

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
${JSON.stringify(buildFormattedAiSummary(data), null, 2)}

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
