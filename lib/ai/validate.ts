import { z } from "zod";
import { pillarOrder, type PillarId } from "@/content/pillars";
import { sectorProfile } from "@/content/sectors";
import type { BusinessType, Currency, GuestType, OutcomeCounts, ScoreResult, SimulationResult, MoneyResult } from "@/lib/types";

export const PROMPT_VERSION = "narrative.v2";

export interface NarrativePayload {
  business_type: BusinessType | null;
  people: string;
  archetype_labels: Record<GuestType, string>;
  currency: Currency | null;
  scores: Record<PillarId, number>;
  total: number;
  band: string;
  weakest: PillarId[];
  counts: OutcomeCounts;
  counts_by_type: Record<GuestType, OutcomeCounts>;
  money: {
    value_per_booking: number;
    value_if_all_booked: number;
    value_of_simulated_bookings: number;
    gap: number;
    scale_1pct: number;
    scale_5pct: number;
    scale_10pct: number;
    formatted: Record<string, string>;
  } | null;
}

export const GUEST_TYPE_IDS: GuestType[] = [
  "international_visitor",
  "diaspora_family",
  "expat_resident",
  "business_or_event_buyer",
  "local_leisure_guest",
];

const pillarEnum = z.enum(pillarOrder as [PillarId, ...PillarId[]]);

export const narrativeSchema = z.object({
  headline: z.string().min(1),
  guest_reasons: z.object({
    international_visitor: z.string().min(1),
    diaspora_family: z.string().min(1),
    expat_resident: z.string().min(1),
    business_or_event_buyer: z.string().min(1),
    local_leisure_guest: z.string().min(1),
  }),
  pillar_sentences: z.object({
    one_clear_story: z.string().min(1),
    online_first_impression: z.string().min(1),
    reviews_reputation: z.string().min(1),
    pricing_bookings: z.string().min(1),
    food_menu: z.string().min(1),
    guest_experience: z.string().min(1),
    team_ownership: z.string().min(1),
    systems_numbers: z.string().min(1),
  }),
  burning_issues: z
    .array(
      z.object({
        pillar: pillarEnum,
        what: z.string().min(1),
        why_guests_care: z.string().min(1),
        action_this_month: z.string().min(1),
      }),
    )
    .length(3),
  impact_summary: z.string().min(1),
  next_step_text: z.string().min(1),
});

export const BANNED_PHRASES = [
  "guarantee",
  "guaranteed",
  "will earn",
  "will increase revenue",
  "roi",
  "return on investment",
  "best in addis",
  "the best",
  "unlock",
  "elevate",
  "world-class journey",
  "seamless",
  "passionate",
  "our team",
  "we have lived both sides",
  "principal advisor",
  "evaluator bench",
  "evaluator",
  "operators with international experience",
  "international hotel experience",
  "free audit",
  "fabricated",
  "fake",
];

const FORBIDDEN_BUSINESS_NAMES = [
  "bonanza",
  "vulcan",
  "hilton",
  "sheraton",
  "marriott",
  "radisson",
  "hyatt",
  "ramada",
  "golden tulip",
  "harmony hotel",
  "capital hotel",
];

export function buildNarrativePayload(
  score: ScoreResult,
  simulation: SimulationResult | null,
  money: MoneyResult | null,
  businessType: BusinessType | null,
  currency: Currency | null,
): NarrativePayload {
  const profile = sectorProfile(businessType);
  return {
    business_type: businessType,
    people: profile.people,
    archetype_labels: profile.archetypes,
    currency,
    scores: score.pillars,
    total: score.total,
    band: score.band,
    weakest: score.weakest,
    counts: simulation?.counts ?? {
      never_heard: 0,
      heard_not_booked: 0,
      booked_happy: 0,
      booked_unhappy: 0,
    },
    counts_by_type:
      simulation?.by_type ??
      (Object.fromEntries(
        GUEST_TYPE_IDS.map((id) => [
          id,
          {
            never_heard: 0,
            heard_not_booked: 0,
            booked_happy: 0,
            booked_unhappy: 0,
          },
        ]),
      ) as Record<GuestType, OutcomeCounts>),
    money: money
      ? {
          value_per_booking: money.value_per_booking,
          value_if_all_booked: money.value_if_all_booked,
          value_of_simulated_bookings: money.value_of_simulated_bookings,
          gap: money.gap,
          scale_1pct: money.scale_1pct,
          scale_5pct: money.scale_5pct,
          scale_10pct: money.scale_10pct,
          formatted: money.formatted,
        }
      : null,
  };
}

export function allowedNumbers(payload: NarrativePayload): Set<number> {
  const allowed = new Set<number>();
  for (let value = 0; value <= 4; value += 1) allowed.add(value);
  for (let value = 10; value <= 32; value += 1) allowed.add(value);
  allowed.add(100);

  for (const count of Object.values(payload.counts)) allowed.add(count);
  for (const counts of Object.values(payload.counts_by_type)) {
    for (const count of Object.values(counts)) allowed.add(count);
  }
  for (const score of Object.values(payload.scores)) allowed.add(score);
  allowed.add(payload.total);

  if (payload.money) {
    for (const [key, value] of Object.entries(payload.money)) {
      if (typeof value === "number") allowed.add(value);
    }
    for (const formatted of Object.values(payload.money.formatted)) {
      for (const match of formatted.matchAll(/\d+/g)) {
        allowed.add(Number(match[0]));
      }
    }
  }

  return allowed;
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(strings);
  }
  return [];
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

export function validateNarrative(
  raw: unknown,
  payload: NarrativePayload,
): ValidationResult {
  const parsed = narrativeSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map(
        (issue) => `${issue.path.join(".")}: ${issue.message}`,
      ),
    };
  }

  const narrative = parsed.data;
  const errors: string[] = [];

  const issuePillars = narrative.burning_issues.map((issue) => issue.pillar);
  const expected = payload.weakest;
  if (
    issuePillars.length !== 3 ||
    expected.some((pillar, index) => issuePillars[index] !== pillar)
  ) {
    errors.push("burning_issues must match the three weakest pillars in order");
  }

  const allowed = allowedNumbers(payload);
  const allText = strings(narrative).join(" ");
  for (const match of allText.matchAll(/\d[\d,]*/g)) {
    const value = Number(match[0].replace(/,/g, ""));
    if (!allowed.has(value)) errors.push(`invented number: ${match[0]}`);
  }

  const lower = allText.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) errors.push(`banned phrase: ${phrase}`);
  }
  for (const name of FORBIDDEN_BUSINESS_NAMES) {
    if (lower.includes(name)) errors.push(`forbidden business name: ${name}`);
  }

  for (const [type, reason] of Object.entries(narrative.guest_reasons)) {
    if (wordCount(reason) >= 60) errors.push(`guest reason too long: ${type}`);
  }

  for (const issue of narrative.burning_issues) {
    const total =
      wordCount(issue.what) +
      wordCount(issue.why_guests_care) +
      wordCount(issue.action_this_month);
    if (total >= 80) errors.push(`burning issue too long: ${issue.pillar}`);
  }

  if (wordCount(narrative.headline) > 30) errors.push("headline too long");

  return { ok: errors.length === 0, errors };
}
