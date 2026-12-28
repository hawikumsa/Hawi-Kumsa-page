"use client";

import { useState } from "react";
import { standards } from "@/content/standards";

export function StandardsCards() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {standards.map((standard) => {
        const isFlipped = Boolean(flipped[standard.id]);
        return (
          <div key={standard.id} className="flex flex-col">
            <div className="flip" data-flipped={isFlipped}>
              <div className="flip-inner">
                <div className="flip-face on-dark" aria-hidden={isFlipped}>
                  <div className="flex items-baseline justify-between">
                    <span className="index-number">{standard.order}</span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                      Standard
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-3xl">{standard.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-paper/80">{standard.test}</p>
                  <div className="mt-auto border-t border-line-soft pt-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                      Measure
                    </p>
                    <p className="mt-1 font-serif text-xl text-accent">{standard.measure}</p>
                  </div>
                </div>

                <div className="flip-face flip-back" aria-hidden={!isFlipped}>
                  <div className="flex items-baseline justify-between">
                    <span className="eyebrow-dark">{standard.name}</span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-dark">
                      Benchmark scenario
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-danger-on-paper">
                      Failing
                    </p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-ink/80">
                      {standard.failing}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-ink/15 pt-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                      Passing
                    </p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-ink/80">
                      {standard.passing}
                    </p>
                  </div>
                  <p className="mt-auto pt-3 text-[0.68rem] text-muted-dark">
                    {standard.sector}. Built to show the standard, not to report a business.
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="mt-3 self-start font-mono text-[0.62rem] uppercase tracking-[0.12em] text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
              aria-pressed={isFlipped}
              onClick={() =>
                setFlipped((current) => ({
                  ...current,
                  [standard.id]: !current[standard.id],
                }))
              }
            >
              {isFlipped ? "Show the standard" : "See failing and passing examples"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
