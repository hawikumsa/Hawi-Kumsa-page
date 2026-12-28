import type { CSSProperties } from "react";
import {
  GUEST_TYPES,
  OUTCOMES,
  OUTCOME_COLOURS,
  runSimulation,
} from "@/lib/model/simulation";
import { scoreSelfCheck } from "@/lib/scoring/score";
import type { Answers, BusinessInputs } from "@/lib/types";

const sampleAnswers: Answers = {
  q1: 2,
  q2: 1,
  q3: 2,
  q4: 1,
  q5: 1,
  q6: 2,
  q7: 1,
  q8: 1,
  q9: 2,
  q10: 1,
  q11: 1,
  q12: 2,
  q13: 1,
  q14: 1,
  q15: 1,
  q16: 1,
};

const sampleBusiness: BusinessInputs = {
  name: "Benchmark scenario · Hotel A",
  type: "hotel",
  rooms: 40,
  price_or_spend: 90,
  currency: "USD",
  occupancy_band: "60_80",
  nights: 2,
  fb_spend_per_stay: 30,
};

const outcomeLabels = {
  never_heard: "Never heard of you",
  heard_not_booked: "Heard, did not book",
  booked_happy: "Booked, happy",
  booked_unhappy: "Booked, unhappy",
} as const;

function dotStyle(colour: string, shape: string): CSSProperties {
  if (shape === "diamond") {
    return { backgroundColor: colour, transform: "rotate(45deg)" };
  }
  if (shape === "triangle") {
    return {
      backgroundColor: colour,
      clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
    };
  }
  if (shape === "ring") {
    return {
      backgroundColor: "transparent",
      border: `1.5px solid ${colour}`,
      borderRadius: "50%",
    };
  }
  if (shape === "circle") {
    return { backgroundColor: colour, borderRadius: "50%" };
  }
  return { backgroundColor: colour };
}

export function GuestMosaic() {
  const score = scoreSelfCheck(sampleAnswers);
  const simulation = runSimulation(sampleAnswers, score, sampleBusiness);
  const types = Object.fromEntries(GUEST_TYPES.map((type) => [type.id, type]));

  return (
    <div className="mosaic">
      <div className="mosaic-dots" aria-hidden="true">
        {simulation.dots.map((dot, index) => {
          const type = types[dot.guest_type];
          return (
            <span
              key={dot.id}
              className="mosaic-dot"
              style={{
                ...dotStyle(type.colour, type.shape),
                animationDelay: `${Math.min(index * 14, 900)}ms`,
              }}
            />
          );
        })}
      </div>

      <div className="mosaic-side">
        <div className="grid grid-cols-2 gap-4">
          {OUTCOMES.map((outcome) => (
            <div key={outcome} className="border-t border-ink/15 pt-3">
              <p className="font-serif text-4xl leading-none">
                {simulation.counts[outcome]}
              </p>
              <p className="mt-2 flex items-center gap-2 font-mono text-[0.56rem] uppercase leading-tight tracking-[0.1em] text-muted-dark">
                <span
                  className="h-2 w-2 shrink-0"
                  style={{ backgroundColor: OUTCOME_COLOURS[outcome] }}
                  aria-hidden="true"
                />
                {outcomeLabels[outcome]}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-ink/15 pt-4">
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
            Guest types
          </p>
          <ul className="mt-3 space-y-2">
            {GUEST_TYPES.map((type) => (
              <li key={type.id} className="flex items-center gap-3 text-xs text-ink/75">
                <span
                  className="h-2.5 w-2.5 shrink-0"
                  style={dotStyle(type.colour, type.shape)}
                  aria-hidden="true"
                />
                <span>{type.label}</span>
                <span className="ml-auto font-mono tabular-nums text-muted-dark">
                  {Math.round(type.weight * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="sr-only">
        Of 100 simulated guests, {simulation.counts.never_heard} never heard of the
        business, {simulation.counts.heard_not_booked} heard but did not book,{" "}
        {simulation.counts.booked_happy} booked and were happy, and{" "}
        {simulation.counts.booked_unhappy} booked and were not.
      </p>
    </div>
  );
}
