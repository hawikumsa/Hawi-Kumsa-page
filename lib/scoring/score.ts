import { pillarOrder, type PillarId } from "@/content/pillars";
import type { Answers, QuestionId, ScoreBand, ScoreResult } from "@/lib/types";

export const QUESTION_IDS: QuestionId[] = Array.from(
  { length: 16 },
  (_, index) => `q${index + 1}` as QuestionId,
);

export const PILLAR_QUESTIONS: Record<
  PillarId,
  readonly [QuestionId, QuestionId]
> = {
  one_clear_story: ["q1", "q2"],
  online_first_impression: ["q3", "q4"],
  reviews_reputation: ["q5", "q6"],
  pricing_bookings: ["q7", "q8"],
  food_menu: ["q9", "q10"],
  guest_experience: ["q11", "q12"],
  team_ownership: ["q13", "q14"],
  systems_numbers: ["q15", "q16"],
};

export function bandForTotal(total: number): ScoreBand {
  if (total < 0 || total > 32) {
    throw new RangeError("Total must be between 0 and 32.");
  }
  if (total <= 10) return "needs_urgent_attention";
  if (total <= 21) return "uneven";
  return "strong_foundations";
}

export function isComplete(answers: Partial<Answers>): answers is Answers {
  return QUESTION_IDS.every((id) => {
    const value = answers[id];
    return value === 0 || value === 1 || value === 2;
  });
}

export function scoreSelfCheck(answers: Partial<Answers>): ScoreResult {
  if (!isComplete(answers)) {
    throw new Error("All sixteen questions must be answered with 0, 1 or 2.");
  }

  const pillars = {} as Record<PillarId, number>;
  for (const pillar of pillarOrder) {
    const [first, second] = PILLAR_QUESTIONS[pillar];
    pillars[pillar] = answers[first] + answers[second];
  }

  const total = pillarOrder.reduce((sum, pillar) => sum + pillars[pillar], 0);

  const ordered = [...pillarOrder].sort((a, b) => {
    const difference = pillars[a] - pillars[b];
    if (difference !== 0) return difference;
    return pillarOrder.indexOf(a) - pillarOrder.indexOf(b);
  });

  return {
    pillars,
    total,
    band: bandForTotal(total),
    weakest: [ordered[0], ordered[1], ordered[2]],
  };
}
