"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { checkCopy } from "@/content/copy/check";
import { questionsFor } from "@/content/check-questions";
import { pillarName, sectorProfile, sectors } from "@/content/sectors";
import { buildLocalReport } from "@/lib/report/local";
import {
  loadSector,
  saveAnswers,
  saveReport,
  saveSector,
} from "@/lib/check/storage";
import { SimulationView } from "@/components/check/SimulationView";
import type { Answers, BusinessInputs, BusinessType, Currency, OccupancyBand, ReportModel } from "@/lib/types";

type Phase = "intro" | "sector" | "questions" | "business" | "simulation" | "preparing";

const initialForm = {
  name: "",
  rooms: "40",
  covers: "120",
  price: "90",
  currency: "USD" as Currency,
  occupancy: "60_80" as OccupancyBand,
  nights: "2",
  fb: "30",
  days: "360",
  deals: "24",
  events: "40",
};

type FormState = typeof initialForm;

const sectorFormDefaults: Partial<Record<BusinessType, Partial<FormState>>> = {
  restaurant: { covers: "80", price: "600", currency: "ETB" },
  clinic: { covers: "40", price: "1200", currency: "ETB", days: "300" },
  real_estate: { deals: "12", price: "250000", currency: "ETB" },
  event_venue: { events: "30", price: "150000", currency: "ETB" },
  other: { covers: "40", price: "800", currency: "ETB" },
};

function formDefaultsFor(value: BusinessType | null): FormState {
  return { ...initialForm, ...(value ? sectorFormDefaults[value] : undefined) };
}

export function CheckFlow({ simulationEnabled }: { simulationEnabled: boolean }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("intro");
  const [sector, setSector] = useState<BusinessType | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<ReportModel | null>(null);
  const [slow, setSlow] = useState(false);
  const apiReportRef = useRef<ReportModel | null>(null);

  const questions = useMemo(() => questionsFor(sector), [sector]);

  const answeredCount = useMemo(
    () =>
      questions.filter((question) => {
        const value = answers[question.id as keyof Answers];
        return value === 0 || value === 1 || value === 2;
      }).length,
    [answers, questions],
  );

  const current = questions[index];
  const currentAnswer = current ? answers[current.id as keyof Answers] : undefined;
  const complete = answeredCount === questions.length;

  function choose(value: 0 | 1 | 2) {
    if (!current) return;
    const next = { ...answers, [current.id]: value };
    setAnswers(next);
    saveAnswers(next);
  }

  function nextQuestion() {
    if (currentAnswer === undefined) return;
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setError(null);
    } else {
      setPhase("business");
    }
  }

  function beginCheck() {
    let restored: Partial<Answers> = {};
    try {
      const raw = window.sessionStorage.getItem("lucid.answers.v1");
      if (raw) restored = JSON.parse(raw) as Partial<Answers>;
    } catch {
      // Ignore a corrupt draft.
    }
    const saved = loadSector();
    const resolved = sectors.find((entry) => entry.id === saved);
    const chosen = sector ?? resolved?.id ?? null;
    if (chosen) {
      setSector(chosen);
      setForm(formDefaultsFor(chosen));
      const answered = Object.values(restored).filter(
        (value) => value === 0 || value === 1 || value === 2,
      ).length;
      const count = questionsFor(chosen).length;
      setAnswers(restored);
      setIndex(answered > 0 && answered < count ? answered : 0);
      setPhase("questions");
      return;
    }
    setPhase("sector");
  }

  function chooseSector(value: BusinessType) {
    if (sector && sector !== value) {
      setAnswers({});
      saveAnswers({});
      setIndex(0);
    }
    setSector(value);
    saveSector(value);
    setForm(formDefaultsFor(value));
  }

  function confirmSector() {
    if (!sector) return;
    setIndex(0);
    setPhase("questions");
  }

  function numberField(value: string): number {
    return Number(value);
  }

  function parseBusiness(): BusinessInputs | null {    if (!sector) return null;
    const price = numberField(form.price);
    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a price greater than zero, or skip this step.");
      return null;
    }

    if (sector === "hotel") {
      const rooms = numberField(form.rooms);
      if (!Number.isInteger(rooms) || rooms < 1 || rooms > 1000) {
        setError("Rooms must be a whole number between 1 and 1,000.");
        return null;
      }
      return {
        name: form.name.trim() || undefined,
        type: sector,
        rooms,
        price_or_spend: price,
        currency: form.currency,
        occupancy_band: form.occupancy,
        nights: numberField(form.nights) || 1,
        fb_spend_per_stay: numberField(form.fb) || 0,
      };
    }

    if (sector === "real_estate") {
      const deals = numberField(form.deals);
      if (!Number.isInteger(deals) || deals < 1 || deals > 100_000) {
        setError("Deals per year must be a whole number between 1 and 100,000.");
        return null;
      }
      return {
        name: form.name.trim() || undefined,
        type: sector,
        price_or_spend: price,
        currency: form.currency,
        deals_per_year: deals,
      };
    }

    if (sector === "event_venue") {
      const events = numberField(form.events);
      if (!Number.isInteger(events) || events < 1 || events > 100_000) {
        setError("Events per year must be a whole number between 1 and 100,000.");
        return null;
      }
      return {
        name: form.name.trim() || undefined,
        type: sector,
        price_or_spend: price,
        currency: form.currency,
        events_per_year: events,
      };
    }

    const covers = numberField(form.covers);
    if (!Number.isInteger(covers) || covers < 1 || covers > 2000) {
      setError("The daily volume must be a whole number between 1 and 2,000.");
      return null;
    }
    const days = numberField(form.days);
    if (!Number.isInteger(days) || days < 1 || days > 366) {
      setError("Days open must be a whole number between 1 and 366.");
      return null;
    }

    return {
      name: form.name.trim() || undefined,
      type: sector,
      covers_per_day: covers,
      price_or_spend: price,
      currency: form.currency,
      days_open_per_year: days,
    };
  }

  async function runCheck(finalBusiness: BusinessInputs | null) {
    if (!complete || !sector) return;
    setError(null);
    const local = buildLocalReport(answers as Answers, finalBusiness, sector, simulationEnabled);
    setReport(local);
    saveReport(local);

    const apiPromise = fetch("/api/narrative", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        answers,
        business: finalBusiness,
        sector,
        consent_to_simulation: true,
      }),
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const data = (await response.json()) as { report?: ReportModel };
        if (data.report) {
          apiReportRef.current = data.report;
          saveReport(data.report);
          return data.report;
        }
        return null;
      })
      .catch(() => null);

    if (simulationEnabled && local.simulation) {
      setPhase("simulation");
      return;
    }

    setPhase("preparing");
    const slowTimer = window.setTimeout(() => setSlow(true), 12_000);
    await Promise.race([
      apiPromise,
      new Promise((resolve) => window.setTimeout(resolve, 40_000)),
    ]);
    window.clearTimeout(slowTimer);
    const final = apiReportRef.current ?? local;
    saveReport(final);
    router.push("/check/impact");
  }

  function finishSimulation() {
    const final = apiReportRef.current ?? report;
    if (final) {
      saveReport(final);
      router.push("/check/impact");
    }
  }

  const profile = sectorProfile(sector);

  if (phase === "simulation" && report?.simulation) {
    return (
      <div className="shell py-12 lg:py-16">
        <SimulationView
          simulation={report.simulation}
          businessName={report.business_name}
          sector={sector}
          onDone={finishSimulation}
        />
      </div>
    );
  }

  if (phase === "preparing") {
    return (
      <div className="shell flex min-h-[60vh] flex-col justify-center py-20">
        <p className="eyebrow">{checkCopy.eyebrow}</p>
        <h1 className="heading mt-4">Your result is being prepared.</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          {slow ? checkCopy.simulation.slow : checkCopy.simulation.loading}
        </p>
        <div className="mt-8 h-px w-48 bg-line-soft">
          <div className="h-px w-1/2 animate-pulse bg-accent" />
        </div>
      </div>
    );
  }

  if (phase === "intro") {
    return (
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{checkCopy.eyebrow}</p>
            <h1 className="display mt-5">{checkCopy.heading}</h1>
            <p className="lede mt-7 max-w-xl">{checkCopy.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" className="btn btn-brass" onClick={beginCheck}>
                {checkCopy.startLabel}
              </button>
              <Link href="/method" className="btn btn-ghost">
                How the score works
              </Link>
            </div>
            <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
              16 questions · about ten minutes · free
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="paper p-7">
              <p className="eyebrow-dark">What you receive</p>
              <ol className="mt-5 space-y-4">
                {[
                  "A score out of 32 and one of three bands.",
                  "Your three weakest areas, with one action for this month.",
                  "A simulation of one hundred customers, if you add a few figures.",
                  "The full report by email, if you ask for it.",
                ].map((item, itemIndex) => (
                  <li key={item} className="flex gap-3 border-t border-ink/15 pt-3">
                    <span className="font-mono text-[0.6rem] text-muted-dark">
                      0{itemIndex + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-ink/80">{item}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-ink/15 pt-4 text-xs leading-relaxed text-muted-dark">
                {checkCopy.disclaimer}
              </p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Your answers stay in this browser until you submit. The report email is optional.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "sector") {
    return (
      <div className="shell py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow">{checkCopy.sectorStep.eyebrow}</p>
          <h1 className="heading mt-4">{checkCopy.sectorStep.heading}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            {checkCopy.sectorStep.body}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {sectors.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="choice text-left"
                data-selected={sector === entry.id}
                aria-pressed={sector === entry.id}
                onClick={() => chooseSector(entry.id)}
              >
                <span className="choice-key">{sector === entry.id ? "✓" : ""}</span>
                <span>
                  <span className="block font-serif text-xl">{entry.label}</span>
                  <span className="mt-0.5 block text-xs opacity-70">{entry.example}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="btn btn-dark"
              onClick={confirmSector}
              disabled={!sector}
            >
              {checkCopy.sectorStep.cta}
            </button>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
              The questions change with the type you choose.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "business") {
    const money = profile.money;
    return (
      <div className="shell py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">{checkCopy.businessStep.eyebrow}</p>
          <h1 className="heading mt-4">{checkCopy.businessStep.heading}</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Add a few figures and the report can show what one {profile.person} is worth, and
            what one percent of your annual revenue looks like. Skip if you prefer. The score
            works either way.
          </p>

          <div className="paper mt-8 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field sm:col-span-2">
                <label className="label" htmlFor="business-name">
                  Business name (optional)
                </label>
                <input
                  id="business-name"
                  className="input"
                  maxLength={80}
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Your business"
                />
              </div>

              {money.volume === "rooms" ? (
                <div className="field">
                  <label className="label" htmlFor="rooms">
                    {money.volumeLabel}
                  </label>
                  <input
                    id="rooms"
                    className="input"
                    type="number"
                    min={1}
                    max={1000}
                    value={form.rooms}
                    onChange={(event) => setForm({ ...form, rooms: event.target.value })}
                  />
                  <p className="text-xs text-muted-dark">{money.volumeHint}</p>
                </div>
              ) : null}

              {money.volume === "covers" ? (
                <div className="field">
                  <label className="label" htmlFor="covers">
                    {money.volumeLabel}
                  </label>
                  <input
                    id="covers"
                    className="input"
                    type="number"
                    min={1}
                    max={2000}
                    value={form.covers}
                    onChange={(event) => setForm({ ...form, covers: event.target.value })}
                  />
                  <p className="text-xs text-muted-dark">{money.volumeHint}</p>
                </div>
              ) : null}

              {money.volume === "deals" ? (
                <div className="field">
                  <label className="label" htmlFor="deals">
                    {money.volumeLabel}
                  </label>
                  <input
                    id="deals"
                    className="input"
                    type="number"
                    min={1}
                    max={100000}
                    value={form.deals}
                    onChange={(event) => setForm({ ...form, deals: event.target.value })}
                  />
                  <p className="text-xs text-muted-dark">{money.volumeHint}</p>
                </div>
              ) : null}

              {money.volume === "events" ? (
                <div className="field">
                  <label className="label" htmlFor="events">
                    {money.volumeLabel}
                  </label>
                  <input
                    id="events"
                    className="input"
                    type="number"
                    min={1}
                    max={100000}
                    value={form.events}
                    onChange={(event) => setForm({ ...form, events: event.target.value })}
                  />
                  <p className="text-xs text-muted-dark">{money.volumeHint}</p>
                </div>
              ) : null}

              <div className="field">
                <label className="label" htmlFor="price">
                  {money.priceLabel}
                </label>
                <input
                  id="price"
                  className="input"
                  type="number"
                  min={1}
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: event.target.value })}
                />
              </div>

              <div className="field">
                <label className="label" htmlFor="currency">
                  Currency
                </label>
                <select
                  id="currency"
                  className="input"
                  value={form.currency}
                  onChange={(event) =>
                    setForm({ ...form, currency: event.target.value as Currency })
                  }
                >
                  <option value="ETB">Birr (ETB)</option>
                  <option value="USD">US dollars (USD)</option>
                </select>
              </div>

              {sector === "hotel" ? (
                <div className="field sm:col-span-2">
                  <label className="label" htmlFor="occupancy">
                    Average occupancy
                  </label>
                  <select
                    id="occupancy"
                    className="input"
                    value={form.occupancy}
                    onChange={(event) =>
                      setForm({ ...form, occupancy: event.target.value as OccupancyBand })
                    }
                  >
                    <option value="under_40">Under 40%</option>
                    <option value="40_60">40% to 60%</option>
                    <option value="60_80">60% to 80%</option>
                    <option value="over_80">Over 80%</option>
                    <option value="dont_know">I do not know</option>
                  </select>
                  <p className="text-xs text-muted-dark">
                    If you choose I do not know, the model uses the middle band and says so.
                  </p>
                </div>
              ) : null}

              {sector === "hotel" ? (
                <>
                  <div className="field">
                    <label className="label" htmlFor="nights">
                      Average nights per stay
                    </label>
                    <input
                      id="nights"
                      className="input"
                      type="number"
                      min={1}
                      max={60}
                      value={form.nights}
                      onChange={(event) => setForm({ ...form, nights: event.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="fb">
                      Food and drink spend per stay
                    </label>
                    <input
                      id="fb"
                      className="input"
                      type="number"
                      min={0}
                      value={form.fb}
                      onChange={(event) => setForm({ ...form, fb: event.target.value })}
                    />
                  </div>
                </>
              ) : null}

              {money.volume === "covers" ? (
                <div className="field">
                  <label className="label" htmlFor="days">
                    Days open per year
                  </label>
                  <input
                    id="days"
                    className="input"
                    type="number"
                    min={1}
                    max={366}
                    value={form.days}
                    onChange={(event) => setForm({ ...form, days: event.target.value })}
                  />
                </div>
              ) : null}
            </div>

            {error ? (
              <p role="alert" className="mt-5 border-l-2 border-danger pl-3 text-sm text-danger-on-paper">
                {error}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  const parsed = parseBusiness();
                  if (parsed) void runCheck(parsed);
                }}
              >
                {checkCopy.businessStep.submit}
              </button>
              <button
                type="button"
                className="btn btn-paper-ghost"
                onClick={() => void runCheck(null)}
              >
                {checkCopy.businessStep.skip}
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-dark">
              Money sections use these figures only. Nothing is stored until you ask for the
              report by email.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="shell py-12 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
            {checkCopy.questionOf} {index + 1} {checkCopy.of} {questions.length}
          </p>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-accent">
            {Math.round((answeredCount / questions.length) * 100)}%
          </p>
        </div>
        <div className="mt-3 h-px w-full bg-line-soft" aria-hidden="true">
          <div
            className="h-px bg-accent transition-[width] duration-300"
            style={{ width: `${((index + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="paper mt-8 p-6 sm:p-9">
          <p className="eyebrow-dark">
            {profile.label} · {pillarName(current.pillar, sector)}
          </p>
          <h1 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {current.text}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-dark">{current.explanation}</p>

          <div className="mt-8 grid gap-3" role="group" aria-labelledby="answers-label">
            <p id="answers-label" className="sr-only">
              Choose an answer
            </p>
            {checkCopy.answers.map((answer) => (
              <button
                key={answer.value}
                type="button"
                className="choice"
                data-selected={currentAnswer === answer.value}
                aria-pressed={currentAnswer === answer.value}
                onClick={() => choose(answer.value as 0 | 1 | 2)}
              >
                <span className="choice-key">{answer.value === 2 ? "Y" : answer.value === 1 ? "P" : "N"}</span>
                <span>
                  <span className="block font-serif text-xl">{answer.label}</span>
                  <span className="mt-0.5 block text-xs opacity-70">{answer.hint}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              className="btn btn-paper-ghost"
              onClick={() => setIndex(Math.max(0, index - 1))}
              disabled={index === 0}
            >
              {checkCopy.back}
            </button>
            <button
              type="button"
              className="btn btn-dark"
              onClick={nextQuestion}
              disabled={currentAnswer === undefined}
            >
              {index === questions.length - 1 ? checkCopy.seeResult : checkCopy.next}
            </button>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted">
          {checkCopy.disclaimer}
        </p>
        <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted">
          {scorePreview(answers)} questions answered
        </p>
      </div>
    </div>
  );
}

function scorePreview(answers: Partial<Answers>): string {
  const count = Object.values(answers).filter(
    (value) => value === 0 || value === 1 || value === 2,
  ).length;
  return `${count} of 16`;
}
