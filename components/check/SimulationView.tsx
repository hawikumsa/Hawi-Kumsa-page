"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import popupFile from "@/content/popups.json";
import { checkCopy } from "@/content/copy/check";
import { archetypesFor, OUTCOME_COLOURS, OUTCOMES } from "@/lib/model/simulation";
import { pillarName, sectorProfile } from "@/content/sectors";
import type {
  BusinessType,
  Outcome,
  SimulationDot,
  SimulationResult,
} from "@/lib/types";

const W = 900;
const H = 460;
const TOTAL_MS = 18_000;
const WALK_MS = 6_000;
const DOOR_X = 450;
const DOOR_Y = 334;
const START_STEP = 1200;
const LANE_STEP = 70;
const DOT_R = 5;

const popupLines = (
  popupFile as {
    lines: {
      id: string;
      pillar: string;
      outcome: Outcome;
      approved: boolean;
      text: string;
    }[];
  }
).lines.filter((line) => line.approved);

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function ease(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function startTime(id: number): number {
  return Math.floor(id / 10) * START_STEP + (id % 10) * LANE_STEP;
}

function finishTime(id: number): number {
  return startTime(id) + WALK_MS;
}

function position(dot: SimulationDot, elapsed: number) {
  const start = startTime(dot.id);
  const p = clamp((elapsed - start) / WALK_MS);
  const lane = 356 + (dot.id % 5) * 10;
  let x = -24;
  let y = lane;
  let opacity = 1;

  if (dot.outcome === "never_heard") {
    x = -24 + ease(p) * (W + 48);
    opacity = p > 0.94 ? Math.max(0, 1 - (p - 0.94) / 0.06) : 1;
  }

  if (dot.outcome === "heard_not_booked") {
    if (p < 0.55) {
      const q = p / 0.55;
      x = -24 + ease(q) * (DOOR_X + 24);
      y = lane + (340 - lane) * q;
    } else if (p < 0.68) {
      x = DOOR_X;
      y = 340;
    } else {
      const q = (p - 0.68) / 0.32;
      x = DOOR_X - ease(q) * (DOOR_X + 30);
      y = 340;
      opacity = p >= 0.98 ? 0 : 1;
    }
  }

  if (dot.outcome === "booked_happy") {
    if (p < 0.72) {
      const q = p / 0.72;
      x = -24 + ease(q) * (DOOR_X + 24);
      y = lane + (330 - lane) * q;
    } else {
      const q = (p - 0.72) / 0.28;
      x = DOOR_X;
      y = 330 + (DOOR_Y - 330) * q;
    }
    opacity = p > 0.86 ? Math.max(0, 1 - (p - 0.86) / 0.14) : 1;
  }

  if (dot.outcome === "booked_unhappy") {
    if (p < 0.55) {
      const q = p / 0.55;
      x = -24 + ease(q) * (DOOR_X + 24);
      y = lane + (330 - lane) * q;
    } else if (p < 0.72) {
      const q = (p - 0.55) / 0.17;
      x = DOOR_X;
      y = 330 + (DOOR_Y - 330) * q;
      opacity = 1 - q * 0.9;
    } else {
      const q = (p - 0.72) / 0.28;
      x = DOOR_X + 18 + ease(q) * 280;
      y = 350;
      opacity = Math.min(1, q * 4) * (1 - q * 0.85);
    }
  }

  return { x, y, opacity };
}

function pickPopup(dot: SimulationDot): string | null {
  const exact = popupLines.filter(
    (line) => line.outcome === dot.outcome && line.pillar === dot.weakest_pillar,
  );
  const byOutcome = popupLines.filter((line) => line.outcome === dot.outcome);
  const pool = exact.length > 0 ? exact : byOutcome;
  if (pool.length === 0) return null;
  return pool[dot.id % pool.length].text;
}

function countsAt(simulation: SimulationResult, elapsed: number) {
  const counts = {
    never_heard: 0,
    heard_not_booked: 0,
    booked_happy: 0,
    booked_unhappy: 0,
  };
  for (const dot of simulation.dots) {
    if (elapsed >= finishTime(dot.id)) counts[dot.outcome] += 1;
  }
  return counts;
}

function subscribeReducedMotion(callback: () => void): () => void {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function reducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function reducedMotionServerSnapshot(): boolean {
  return false;
}

function DotMark({
  shape,
  colour,
}: {
  shape: "circle" | "square" | "diamond" | "triangle" | "ring";
  colour: string;
}) {
  if (shape === "square") {
    return <rect x={-DOT_R + 0.6} y={-DOT_R + 0.6} width={DOT_R * 2 - 1.2} height={DOT_R * 2 - 1.2} fill={colour} />;
  }
  if (shape === "diamond") {
    return <polygon points={`0,${-DOT_R - 1} ${DOT_R + 1},0 0,${DOT_R + 1} ${-DOT_R - 1},0`} fill={colour} />;
  }
  if (shape === "triangle") {
    return <polygon points={`0,${-DOT_R - 1} ${DOT_R + 1},${DOT_R} ${-DOT_R - 1},${DOT_R}`} fill={colour} />;
  }
  if (shape === "ring") {
    return <circle r={DOT_R - 0.8} fill="none" stroke={colour} strokeWidth={1.9} />;
  }
  return <circle r={DOT_R} fill={colour} />;
}

export function SimulationView({
  simulation,
  businessName,
  sector,
  onDone,
}: {
  simulation: SimulationResult;
  businessName: string;
  sector: BusinessType | null;
  onDone: () => void;
}) {
  const profile = sectorProfile(sector);
  const archetypes = useMemo(() => archetypesFor(sector), [sector]);
  const byType = useMemo(
    () => Object.fromEntries(archetypes.map((type) => [type.id, type])),
    [archetypes],
  );
  const [elapsed, setElapsed] = useState(0);
  const [popup, setPopup] = useState<{ id: number | null; text: string; x: number; y: number } | null>(
    null,
  );
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    reducedMotionSnapshot,
    reducedMotionServerSnapshot,
  );
  const elapsedRef = useRef(0);
  const shownRef = useRef(new Set<number>());
  const popupUntilRef = useRef(0);

  useEffect(() => {
    if (reduced) {
      elapsedRef.current = TOTAL_MS;
      return;
    }

    let frame = 0;
    let start: number | null = null;
    let lastPaint = 0;

    const tick = (time: number) => {
      if (start === null) start = time;
      const value = Math.min(TOTAL_MS, time - start);
      elapsedRef.current = value;

      if (time - lastPaint > 33) {
        lastPaint = time;
        setElapsed(value);
      }

      if (value >= TOTAL_MS) {
        setElapsed(TOTAL_MS);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !profile.popups) return;
    const timer = window.setInterval(() => {
      const now = elapsedRef.current;
      if (now < 800) return;

      if (popup && now > popupUntilRef.current) setPopup(null);
      if (popup && now <= popupUntilRef.current) return;

      for (const dot of simulation.dots) {
        const start = startTime(dot.id);
        const p = (now - start) / WALK_MS;
        if (p < 0.6 || p > 1) continue;
        if (shownRef.current.has(dot.id)) continue;
        const text = pickPopup(dot);
        shownRef.current.add(dot.id);
        if (!text) continue;
        const spot = position(dot, now);
        setPopup({ id: dot.id, text, x: spot.x, y: spot.y });
        popupUntilRef.current = elapsedRef.current + 2400;
        break;
      }
    }, 900);
    return () => window.clearInterval(timer);
  }, [popup, profile.popups, reduced, simulation.dots]);

  function inspect(dot: SimulationDot, x: number, y: number) {
    const type = byType[dot.guest_type];
    if (!type) return;
    const text = `${type.label} · ${profile.outcomes[dot.outcome]} · first place to look: ${pillarName(
      dot.weakest_pillar,
      sector,
    ).toLowerCase()}`;
    setPopup({ id: dot.id, text, x, y });
    popupUntilRef.current = elapsedRef.current + 3200;
  }

  const shownElapsed = reduced ? TOTAL_MS : elapsed;
  const counts = useMemo(
    () => (reduced ? simulation.counts : countsAt(simulation, shownElapsed)),
    [reduced, shownElapsed, simulation],
  );
  const done = reduced || shownElapsed >= TOTAL_MS;
  const progress = reduced ? 1 : shownElapsed / TOTAL_MS;

  return (
    <div>
      <p className="eyebrow">The simulation</p>
      <p className="mt-3 max-w-3xl text-xs leading-relaxed text-ink/70">
        {profile.headline} {checkCopy.simulation.label}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {OUTCOMES.map((outcome) => (
          <div key={outcome} className="border border-line-soft p-3">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 shrink-0"
                style={{ backgroundColor: OUTCOME_COLOURS[outcome] }}
                aria-hidden="true"
              />
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted">
                {profile.outcomes[outcome]}
              </p>
            </div>
            <p className="mt-2 font-serif text-4xl leading-none tabular-nums">
              {counts[outcome]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 h-px w-full bg-line-soft" aria-hidden="true">
        <div
          className="h-px bg-accent transition-[width] duration-200 ease-linear"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <div className="sim-stage mt-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          role="img"
          aria-label={`A stylised street scene. One hundred ${profile.people} walk toward a business. Colour shows the outcome and shape shows the type of ${profile.person}.`}
        >
          <rect width={W} height={H} fill="#0D0D0C" />
          <path d="M0 300h900" stroke="#D4AF37" strokeOpacity="0.08" />

          <g aria-hidden="true">
            <rect x="18" y="236" width="150" height="134" fill="#161513" stroke="#2C2A26" />
            <rect x="44" y="258" width="22" height="18" fill="#D4AF37" fillOpacity="0.18" />
            <rect x="82" y="258" width="22" height="18" fill="#D4AF37" fillOpacity="0.12" />
            <rect x="120" y="258" width="22" height="18" fill="#D4AF37" fillOpacity="0.18" />
            <rect x="44" y="296" width="22" height="18" fill="#D4AF37" fillOpacity="0.1" />

            <rect x="196" y="266" width="86" height="104" fill="#141311" stroke="#2C2A26" />
            <rect x="214" y="286" width="18" height="14" fill="#D4AF37" fillOpacity="0.14" />
            <rect x="246" y="286" width="18" height="14" fill="#D4AF37" fillOpacity="0.1" />

            <rect x="640" y="250" width="110" height="120" fill="#161513" stroke="#2C2A26" />
            <rect x="662" y="272" width="20" height="16" fill="#D4AF37" fillOpacity="0.16" />
            <rect x="700" y="272" width="20" height="16" fill="#D4AF37" fillOpacity="0.1" />
            <rect x="662" y="306" width="20" height="16" fill="#D4AF37" fillOpacity="0.1" />

            <rect x="772" y="226" width="112" height="144" fill="#141311" stroke="#2C2A26" />
            <rect x="794" y="248" width="22" height="16" fill="#D4AF37" fillOpacity="0.14" />
            <rect x="832" y="248" width="22" height="16" fill="#D4AF37" fillOpacity="0.1" />
            <rect x="794" y="282" width="22" height="16" fill="#D4AF37" fillOpacity="0.1" />

            <rect x="300" y="150" width="300" height="220" fill="#191816" stroke="#D4AF37" strokeOpacity="0.45" />
            <rect x="316" y="166" width="268" height="188" fill="none" stroke="#D4AF37" strokeOpacity="0.18" />
            <rect x="330" y="198" width="34" height="30" fill="#D4AF37" fillOpacity="0.2" />
            <rect x="382" y="198" width="34" height="30" fill="#D4AF37" fillOpacity="0.12" />
            <rect x="484" y="198" width="34" height="30" fill="#D4AF37" fillOpacity="0.12" />
            <rect x="536" y="198" width="34" height="30" fill="#D4AF37" fillOpacity="0.2" />
            <rect x="330" y="248" width="34" height="30" fill="#D4AF37" fillOpacity="0.12" />
            <rect x="382" y="248" width="34" height="30" fill="#D4AF37" fillOpacity="0.18" />
            <rect x="484" y="248" width="34" height="30" fill="#D4AF37" fillOpacity="0.18" />
            <rect x="536" y="248" width="34" height="30" fill="#D4AF37" fillOpacity="0.12" />

            <rect x="430" y="300" width="40" height="70" fill="#0D0D0C" stroke="#D4AF37" strokeOpacity="0.6" />
            <path d="M450 300v70" stroke="#D4AF37" strokeOpacity="0.25" />
            <rect x="410" y="286" width="80" height="12" fill="#D4AF37" fillOpacity="0.16" />

            <rect x="0" y="370" width={W} height="90" fill="#1B1A17" />
            <path d="M0 386h900" stroke="#F4EFE6" strokeOpacity="0.1" />
            <path d="M0 414h900" stroke="#D4AF37" strokeOpacity="0.12" strokeDasharray="18 16" />
            <path d="M0 370h900" stroke="#D4AF37" strokeOpacity="0.2" />
          </g>

          <text
            x="450"
            y="178"
            textAnchor="middle"
            fontFamily="var(--font-instrument-serif), Georgia, serif"
            fontSize="17"
            fill="#F4EFE6"
          >
            {businessName.length > 26 ? `${businessName.slice(0, 26)}…` : businessName}
          </text>

          <g aria-hidden="true">
            <rect
              x={((shownElapsed / 90) % 1) * 1040 - 120}
              y="396"
              width="58"
              height="14"
              rx="2"
              fill="#2C2A26"
            />
            <rect
              x={900 - (((shownElapsed / 130) % 1) * 1040)}
              y="424"
              width="46"
              height="12"
              rx="2"
              fill="#26241F"
            />
          </g>

          <g>
            {simulation.dots.map((dot) => {
              const spot = position(dot, shownElapsed);
              const type = byType[dot.guest_type];
              if (!type || spot.opacity <= 0.01) return null;
              const colour = OUTCOME_COLOURS[dot.outcome];
              return (
                <g
                  key={dot.id}
                  transform={`translate(${spot.x} ${spot.y})`}
                  opacity={spot.opacity}
                  onClick={() => inspect(dot, spot.x, spot.y)}
                  style={{ cursor: "pointer" }}
                >
                  <title>{`${type.label} · ${profile.outcomes[dot.outcome]}`}</title>
                  <circle r="13" fill="transparent" />
                  <DotMark shape={type.shape} colour={colour} />
                </g>
              );
            })}
          </g>
        </svg>

        {popup ? (
          <div
            className="sim-popup"
            style={{
              left: `${Math.min(72, Math.max(2, (popup.x / W) * 100))}%`,
              top: `${Math.min(62, Math.max(10, (popup.y / H) * 100))}%`,
            }}
          >
            {popup.text}
          </div>
        ) : null}
      </div>

      <div className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">
            {checkCopy.simulation.legend}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {archetypes.map((type) => (
              <li key={type.id} className="flex items-center gap-2 text-[0.68rem] text-ink/70">
                <svg width="14" height="14" viewBox="-7 -7 14 14" aria-hidden="true">
                  <DotMark shape={type.shape} colour="#16181C" />
                </svg>
                {type.label}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">
            Outcomes
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {OUTCOMES.map((outcome) => (
              <li key={outcome} className="flex items-center gap-2 text-[0.68rem] text-ink/70">
                <span
                  className="inline-block h-2 w-2"
                  style={{ backgroundColor: OUTCOME_COLOURS[outcome] }}
                  aria-hidden="true"
                />
                {profile.outcomes[outcome]}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Tap any {profile.person} in the scene to see its type, outcome and the first place to
        look.
      </p>

      {done ? (
        <div className="mt-6 border-t border-line-soft pt-5">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">
            How the hundred ended
          </p>
          <div className="mt-3 space-y-2">
            {archetypes.map((type) => {
              const entry = simulation.by_type[type.id];
              const total =
                entry.never_heard +
                entry.heard_not_booked +
                entry.booked_happy +
                entry.booked_unhappy;
              return (
                <div key={type.id} className="flex items-center gap-3">
                  <span className="w-40 shrink-0 text-[0.68rem] text-ink/70">{type.label}</span>
                  <div className="flex h-2.5 flex-1 overflow-hidden" aria-hidden="true">
                    {OUTCOMES.map((outcome) =>
                      entry[outcome] > 0 ? (
                        <span
                          key={outcome}
                          style={{
                            width: `${(entry[outcome] / Math.max(1, total)) * 100}%`,
                            backgroundColor: OUTCOME_COLOURS[outcome],
                          }}
                        />
                      ) : null,
                    )}
                  </div>
                  <span className="w-16 shrink-0 text-right font-mono text-[0.58rem] text-muted">
                    {total} of 100
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {`Simulated ${profile.people} so far. ${profile.outcomes.never_heard}: ${counts.never_heard}. ${profile.outcomes.heard_not_booked}: ${counts.heard_not_booked}. ${profile.outcomes.booked_happy}: ${counts.booked_happy}. ${profile.outcomes.booked_unhappy}: ${counts.booked_unhappy}.`}
      </p>

      {reduced ? (
        <p className="mt-5 text-xs leading-relaxed text-muted">
          {checkCopy.simulation.reducedMotion}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" onClick={onDone} className="btn btn-brass">
          {done ? "See my impact" : checkCopy.simulation.skip}
        </button>
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
          {done ? "Simulation complete" : "This is a model, not a forecast"}
        </p>
      </div>
    </div>
  );
}
