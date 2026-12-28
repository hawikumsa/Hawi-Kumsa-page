import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";
import { fallbackNarrative } from "@/lib/ai/fallback";
import {
  PROMPT_VERSION,
  buildNarrativePayload,
  validateNarrative,
  type NarrativePayload,
} from "@/lib/ai/validate";
import type { NarrativeOutput, ScoreResult, SimulationResult, MoneyResult, BusinessType, Currency } from "@/lib/types";

const TIMEOUT_MS = 20_000;

function loadPrompt(): string {
  return readFileSync(
    path.join(process.cwd(), "prompts", "narrative.v2.md"),
    "utf8",
  );
}

export interface NarrativeResult {
  narrative: NarrativeOutput;
  source: "ai" | "fallback";
  prompt_version: string;
  duration_ms: number;
  errors: string[];
}

async function callGemini(
  payload: NarrativePayload,
): Promise<{ text: string; model: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey || !model) throw new Error("Gemini is not configured.");

  const client = new GoogleGenAI({ apiKey });
  const prompt = `${loadPrompt()}\n\n## Input\n\n${JSON.stringify(payload)}`;

  const timeout = new Promise<never>((_, reject) => {
    const timer = setTimeout(() => reject(new Error("Gemini timed out.")), TIMEOUT_MS);
    if (typeof timer === "object" && "unref" in timer) timer.unref();
  });

  const request = client.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.3,
      maxOutputTokens: 4096,
    },
  });

  const response = await Promise.race([request, timeout]);
  const text = response.text;
  if (!text) throw new Error("Gemini returned an empty response.");
  return { text, model };
}

function parseJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

export async function generateNarrative(
  score: ScoreResult,
  simulation: SimulationResult | null,
  money: MoneyResult | null,
  businessType: BusinessType | null,
  currency: Currency | null,
): Promise<NarrativeResult> {
  const started = Date.now();
  const payload = buildNarrativePayload(
    score,
    simulation,
    money,
    businessType,
    currency,
  );
  const errors: string[] = [];

  const counts = simulation?.counts ?? {
    never_heard: 0,
    heard_not_booked: 0,
    booked_happy: 0,
    booked_unhappy: 0,
  };

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_MODEL) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const { text } = await callGemini(payload);
        const parsed = parseJson(text);
        const result = validateNarrative(parsed, payload);
        if (result.ok) {
          return {
            narrative: parsed as NarrativeOutput,
            source: "ai",
            prompt_version: PROMPT_VERSION,
            duration_ms: Date.now() - started,
            errors: [],
          };
        }
        errors.push(...result.errors.map((error) => `attempt ${attempt + 1}: ${error}`));
      } catch (error) {
        errors.push(
          `attempt ${attempt + 1}: ${error instanceof Error ? error.message : "unknown error"}`,
        );
      }
    }
  }

  return {
    narrative: fallbackNarrative(score, counts, businessType),
    source: "fallback",
    prompt_version: PROMPT_VERSION,
    duration_ms: Date.now() - started,
    errors,
  };
}
