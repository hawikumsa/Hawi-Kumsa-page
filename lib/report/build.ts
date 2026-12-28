import "server-only";
import ratesFile from "@/content/nbe-rates.json";
import { generateNarrative } from "@/lib/ai/client";
import { PROMPT_VERSION } from "@/lib/ai/validate";
import { computeMoney } from "@/lib/money/money";
import { runSimulation } from "@/lib/model/simulation";
import { scoreSelfCheck } from "@/lib/scoring/score";
import type {
  Answers,
  BusinessInputs,
  BusinessType,
  MoneyResult,
  ReportModel,
  SimulationResult,
} from "@/lib/types";

const rates = ratesFile as {
  rate: number | null;
  date: string | null;
};

export function rateSource(): { rate: number; date: string } | null {
  if (typeof rates.rate !== "number" || !rates.date) return null;
  return { rate: rates.rate, date: rates.date };
}

export function simulationEnabled(): boolean {
  return process.env.SIMULATION_ENABLED !== "false";
}

export async function buildReportModel(
  answers: Answers,
  business: BusinessInputs | null,
  sector: BusinessType | null,
): Promise<ReportModel> {
  const score = scoreSelfCheck(answers);
  const effective = sector ?? business?.type ?? null;

  const enabled = simulationEnabled();

  const simulation: SimulationResult | null = enabled
    ? runSimulation(answers, score, business, effective)
    : null;

  const money: MoneyResult | null = computeMoney(business, simulation, rateSource());

  const narrativeResult = await generateNarrative(
    score,
    simulation,
    money,
    effective,
    business?.currency ?? null,
  );

  return {
    business_name: business?.name?.trim() || "Your business",
    sector: effective,
    business,
    score,
    simulation,
    money,
    narrative: narrativeResult.narrative,
    narrative_source: narrativeResult.source,
    prompt_version: PROMPT_VERSION,
    generated_at: new Date().toISOString(),
    rate_source: rateSource(),
    simulation_enabled: enabled,
  };
}
