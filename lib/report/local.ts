import ratesFile from "@/content/nbe-rates.json";
import { fallbackNarrative } from "@/lib/ai/fallback";
import { PROMPT_VERSION } from "@/lib/ai/validate";
import { computeMoney } from "@/lib/money/money";
import { runSimulation } from "@/lib/model/simulation";
import { scoreSelfCheck } from "@/lib/scoring/score";
import type { Answers, BusinessInputs, BusinessType, ReportModel } from "@/lib/types";

const rates = ratesFile as { rate: number | null; date: string | null };

export function localRateSource(): { rate: number; date: string } | null {
  if (typeof rates.rate !== "number" || !rates.date) return null;
  return { rate: rates.rate, date: rates.date };
}

export function buildLocalReport(
  answers: Answers,
  business: BusinessInputs | null,
  sector: BusinessType | null,
  simulationEnabled: boolean,
): ReportModel {
  const score = scoreSelfCheck(answers);
  const effective = sector ?? business?.type ?? null;
  const enabled = simulationEnabled;
  const simulation = enabled ? runSimulation(answers, score, business, effective) : null;
  const money = computeMoney(business, simulation, localRateSource());
  const counts = simulation?.counts ?? {
    never_heard: 0,
    heard_not_booked: 0,
    booked_happy: 0,
    booked_unhappy: 0,
  };

  return {
    business_name: business?.name?.trim() || "Your business",
    sector: effective,
    business,
    score,
    simulation,
    money,
    narrative: fallbackNarrative(score, counts, effective),
    narrative_source: "fallback",
    prompt_version: PROMPT_VERSION,
    generated_at: new Date().toISOString(),
    rate_source: localRateSource(),
    simulation_enabled: enabled,
  };
}
