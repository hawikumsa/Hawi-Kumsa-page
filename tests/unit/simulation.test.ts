import { describe, expect, it } from "vitest";
import { PILLAR_QUESTIONS, QUESTION_IDS, scoreSelfCheck } from "@/lib/scoring/score";
import {
  archetypesFor,
  runSimulation,
  simulationSeed,
  stableStringify,
} from "@/lib/model/simulation";
import { sectors, weightsSum } from "@/content/sectors";
import { questionsFor } from "@/content/check-questions";
import type { Answers, BusinessInputs, BusinessType } from "@/lib/types";

function answers(value: 0 | 1 | 2): Answers {
  return Object.fromEntries(QUESTION_IDS.map((id) => [id, value])) as Answers;
}

const businesses: Record<BusinessType, BusinessInputs> = {
  hotel: {
    name: "Sample Hotel A",
    type: "hotel",
    rooms: 40,
    price_or_spend: 90,
    currency: "USD",
    occupancy_band: "60_80",
    nights: 2,
    fb_spend_per_stay: 30,
  },
  restaurant: {
    type: "restaurant",
    covers_per_day: 120,
    price_or_spend: 25,
    currency: "ETB",
    days_open_per_year: 360,
  },
  clinic: {
    type: "clinic",
    covers_per_day: 60,
    price_or_spend: 800,
    currency: "ETB",
  },
  real_estate: {
    type: "real_estate",
    deals_per_year: 12,
    price_or_spend: 250_000,
    currency: "ETB",
  },
  event_venue: {
    type: "event_venue",
    events_per_year: 40,
    price_or_spend: 150_000,
    currency: "ETB",
  },
  other: {
    type: "other",
    covers_per_day: 40,
    price_or_spend: 500,
    currency: "ETB",
  },
};

describe("simulation", () => {
  it("is stable for the same answers and business", () => {
    const score = scoreSelfCheck(answers(1));
    const first = runSimulation(answers(1), score, businesses.hotel);
    const second = runSimulation(answers(1), score, businesses.hotel);
    expect(first.counts).toEqual(second.counts);
    expect(first.seed).toBe(second.seed);
    expect(first.dots).toEqual(second.dots);
  });

  it("always returns 100 people across four outcomes", () => {
    const score = scoreSelfCheck(answers(1));
    const result = runSimulation(answers(1), score, businesses.hotel);
    const total = Object.values(result.counts).reduce((sum, value) => sum + value, 0);
    expect(total).toBe(100);
    expect(result.dots).toHaveLength(100);
    expect(Object.keys(result.counts).sort()).toEqual(
      ["booked_happy", "booked_unhappy", "heard_not_booked", "never_heard"].sort(),
    );
  });

  it("runs for every sector with that sector's weights", () => {
    const score = scoreSelfCheck(answers(2));
    for (const sector of sectors) {
      const result = runSimulation(answers(2), score, businesses[sector.id]);
      const total = Object.values(result.counts).reduce((sum, value) => sum + value, 0);
      expect(total, sector.id).toBe(100);
      expect(result.dots).toHaveLength(100);
      expect(Object.values(result.weights).reduce((sum, value) => sum + value, 0)).toBeCloseTo(
        1,
        6,
      );
      for (const type of archetypesFor(sector.id)) {
        expect(result.weights[type.id], `${sector.id} ${type.id}`).toBe(type.weight);
      }
    }
  });

  it("splits by archetype without losing people", () => {
    const score = scoreSelfCheck(answers(2));
    for (const sector of sectors) {
      const result = runSimulation(answers(2), score, businesses[sector.id]);
      const total = Object.values(result.by_type).reduce(
        (sum, counts) =>
          sum +
          counts.never_heard +
          counts.heard_not_booked +
          counts.booked_happy +
          counts.booked_unhappy,
        0,
      );
      expect(total, sector.id).toBe(100);
      expect(weightsSum(sector.id), sector.id).toBeCloseTo(1, 6);
    }
  });

  it("changes the seed when the answers change", () => {
    const scoreOne = scoreSelfCheck(answers(1));
    const scoreTwo = scoreSelfCheck(answers(2));
    expect(simulationSeed(answers(1), businesses.hotel)).not.toBe(
      simulationSeed(answers(2), businesses.hotel),
    );
    expect(runSimulation(answers(1), scoreOne, businesses.hotel).seed).not.toBe(
      runSimulation(answers(2), scoreTwo, businesses.hotel).seed,
    );
  });

  it("changes the seed when the sector changes", () => {
    expect(simulationSeed(answers(1), null, "hotel")).not.toBe(
      simulationSeed(answers(1), null, "clinic"),
    );
  });

  it("offers sixteen questions per sector on the fixed pillars", () => {
    for (const sector of sectors) {
      const questions = questionsFor(sector.id);
      expect(questions, sector.id).toHaveLength(16);
      expect(questions.map((question) => question.id)).toEqual(QUESTION_IDS);
      for (const [pillar, ids] of Object.entries(PILLAR_QUESTIONS)) {
        for (const id of ids) {
          const question = questions.find((entry) => entry.id === id);
          expect(question?.pillar, `${sector.id} ${id}`).toBe(pillar);
        }
      }
    }
  });

  it("formats keys in a stable order", () => {
    expect(stableStringify({ b: 1, a: 2 })).toBe('{"a":2,"b":1}');
  });
});
