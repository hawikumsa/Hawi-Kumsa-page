import type { PillarId } from "@/content/pillars";
import { sectorProfile } from "@/content/sectors";
import type {
  Answers,
  BusinessInputs,
  BusinessType,
  GuestType,
  Outcome,
  OutcomeCounts,
  ScoreResult,
  SimulationDot,
  SimulationResult,
} from "@/lib/types";

export const GUEST_TYPES: {
  id: GuestType;
  label: string;
  weight: number;
  colour: string;
  shape: "circle" | "square" | "diamond" | "triangle" | "ring";
}[] = [
  {
    id: "international_visitor",
    label: "International visitor",
    weight: 0.25,
    colour: "#7FA6C9",
    shape: "circle",
  },
  {
    id: "diaspora_family",
    label: "Diaspora family",
    weight: 0.2,
    colour: "#D4AF37",
    shape: "diamond",
  },
  {
    id: "expat_resident",
    label: "Expat resident",
    weight: 0.15,
    colour: "#8FAF8B",
    shape: "square",
  },
  {
    id: "business_or_event_buyer",
    label: "Business or event buyer",
    weight: 0.25,
    colour: "#C98B7F",
    shape: "triangle",
  },
  {
    id: "local_leisure_guest",
    label: "Local leisure guest",
    weight: 0.15,
    colour: "#B9A7C9",
    shape: "ring",
  },
];

export function archetypesFor(sector: BusinessType | null | undefined) {
  const profile = sectorProfile(sector);
  return GUEST_TYPES.map((type) => ({
    ...type,
    label: profile.archetypes[type.id],
    weight: profile.weights[type.id],
  }));
}

export const OUTCOMES: Outcome[] = [
  "never_heard",
  "heard_not_booked",
  "booked_happy",
  "booked_unhappy",
];

export const OUTCOME_COLOURS: Record<Outcome, string> = {
  never_heard: "#7A746B",
  heard_not_booked: "#C98B7F",
  booked_happy: "#D4AF37",
  booked_unhappy: "#C25B45",
};

export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record).sort();
  return `{${keys
    .map((key) => `${JSON.stringify(key)}:${stableStringify(record[key])}`)
    .join(",")}}`;
}

export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function emptyCounts(): OutcomeCounts {
  return {
    never_heard: 0,
    heard_not_booked: 0,
    booked_happy: 0,
    booked_unhappy: 0,
  };
}

function pickGuestType(
  random: () => number,
  weights: Record<GuestType, number>,
): GuestType {
  const roll = random();
  let cumulative = 0;
  for (const type of GUEST_TYPES) {
    cumulative += weights[type.id];
    if (roll < cumulative) return type.id;
  }
  return GUEST_TYPES[GUEST_TYPES.length - 1].id;
}

function pickWeakestPillar(
  outcome: Outcome,
  score: ScoreResult,
  random: () => number,
): PillarId {
  if (outcome === "never_heard") {
    return random() < 0.5 ? "online_first_impression" : "reviews_reputation";
  }
  if (outcome === "heard_not_booked") return score.weakest[0];
  if (outcome === "booked_unhappy") {
    return random() < 0.5 ? score.weakest[1] : "guest_experience";
  }
  return score.weakest[2];
}

export function simulationSeed(
  answers: Answers,
  business: BusinessInputs | null,
  sector?: BusinessType | null,
): string {
  return stableStringify({
    answers,
    sector: sector ?? business?.type ?? "other",
    business: {
      covers_per_day: business?.covers_per_day ?? null,
      rooms: business?.rooms ?? null,
      deals_per_year: business?.deals_per_year ?? null,
      events_per_year: business?.events_per_year ?? null,
      type: business?.type ?? "other",
    },
  });
}

export function runSimulation(
  answers: Answers,
  score: ScoreResult,
  business: BusinessInputs | null,
  sector?: BusinessType | null,
): SimulationResult {
  const effective = sector ?? business?.type ?? "other";
  const weights = sectorProfile(effective).weights;
  const seed = simulationSeed(answers, business, effective);
  const hash = fnv1a32(seed);
  const random = mulberry32(hash);

  const counts = emptyCounts();
  const byType = Object.fromEntries(
    GUEST_TYPES.map((type) => [type.id, emptyCounts()]),
  ) as Record<GuestType, OutcomeCounts>;
  const dots: SimulationDot[] = [];

  const pillar = score.pillars;
  const hearChance =
    0.2 +
    0.6 *
      ((pillar.online_first_impression + pillar.reviews_reputation) / 2 / 4);
  const considerChance =
    0.3 +
    0.5 * ((pillar.one_clear_story + pillar.pricing_bookings) / 2 / 4);
  const bookChance = 0.4 + 0.4 * (pillar.pricing_bookings / 4);
  const happyChance =
    0.3 +
    0.6 * ((pillar.guest_experience + pillar.food_menu) / 2 / 4);

  for (let index = 0; index < 100; index += 1) {
    const guestType = pickGuestType(random, weights);
    const heard = random() < hearChance;
    const considered = heard ? random() < considerChance : false;
    const booked = considered ? random() < bookChance : false;
    const happy = booked ? random() < happyChance : false;

    const outcome: Outcome = !heard
      ? "never_heard"
      : !booked
        ? "heard_not_booked"
        : happy
          ? "booked_happy"
          : "booked_unhappy";

    counts[outcome] += 1;
    byType[guestType][outcome] += 1;

    dots.push({
      id: index,
      guest_type: guestType,
      outcome,
      weakest_pillar: pickWeakestPillar(outcome, score, random),
    });
  }

  return {
    seed,
    counts,
    by_type: byType,
    dots,
    weights,
    calibrated_on: null,
  };
}
