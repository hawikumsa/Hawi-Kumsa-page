"use client";

import Link from "next/link";
import { useEffect } from "react";
import { checkCopy } from "@/content/copy/check";
import { pillarName, sectorProfile } from "@/content/sectors";
import { bandById } from "@/content/pricing";
import { archetypesFor, OUTCOME_COLOURS, OUTCOMES } from "@/lib/model/simulation";
import { formatMoney } from "@/lib/money/money";
import type { ReportModel } from "@/lib/types";

function occupancyLabel(value: string | null | undefined): string {
  if (value === "under_40") return "Under 40%";
  if (value === "40_60") return "40% to 60%";
  if (value === "60_80") return "60% to 80%";
  if (value === "over_80") return "Over 80%";
  return "60% to 80%, used as the middle band";
}

export function ImpactView({ report }: { report: ReportModel }) {
  const { score, simulation, money, narrative, business } = report;
  const sector = report.sector ?? business?.type ?? null;
  const profile = sectorProfile(sector);
  const archetypes = archetypesFor(sector);
  const issues = narrative?.burning_issues ?? [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const volumeValue =
    sector === "hotel"
      ? business?.rooms
      : sector === "real_estate"
        ? business?.deals_per_year
        : sector === "event_venue"
          ? business?.events_per_year
          : business?.covers_per_day;

  const mixLine = archetypes
    .map((type) => `${Math.round(type.weight * 100)}% ${type.label.toLowerCase()}`)
    .join(", ");

  return (
    <div className="shell py-12 lg:py-16">
      <p className="eyebrow">{checkCopy.impact.eyebrow}</p>
      <h1 className="heading mt-4">{profile.headline}</h1>

      {simulation ? (
        <>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
            {checkCopy.simulation.label}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {OUTCOMES.map((outcome) => (
              <div key={outcome} className="card p-5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: OUTCOME_COLOURS[outcome] }}
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted">
                    {profile.outcomes[outcome]}
                  </p>
                </div>
                <p className="mt-3 font-serif text-5xl leading-none tabular-nums">
                  {simulation.counts[outcome]}
                </p>
              </div>
            ))}
          </div>

          {narrative?.impact_summary ? (
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink/80">
              {narrative.impact_summary}
            </p>
          ) : null}
        </>
      ) : (
        <div className="card-brass mt-8 max-w-3xl p-6">
          <p className="font-serif text-2xl">The simulation is being prepared.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {checkCopy.impact.simulationOff}
          </p>
        </div>
      )}

      <section className="mt-14">
        <p className="eyebrow">01 · The score</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-12">
          <div className="paper p-6 lg:col-span-4">
            <div className="flex items-end gap-3">
              <span className="font-serif text-6xl leading-none">{score.total}</span>
              <span className="pb-2 font-mono text-xs text-muted-dark">/ 32</span>
            </div>
            <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-dark">
              {checkCopy.bands[score.band].label}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              {checkCopy.bands[score.band].explanation}
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {issues.map((issue, index) => (
                <div key={issue.pillar} className="card p-5">
                  <p className="index-number">0{index + 1}</p>
                  <p className="mt-2 font-serif text-2xl">{pillarName(issue.pillar, sector)}</p>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {score.pillars[issue.pillar]} / 4
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{issue.what}</p>
                </div>
              ))}
              <div className="card p-5">
                <p className="eyebrow">The rest of the score</p>
                <ul className="mt-3 space-y-2">
                  {Object.entries(score.pillars)
                    .filter(([pillar]) => !score.weakest.includes(pillar as never))
                    .map(([pillar, value]) => (
                      <li key={pillar} className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-ink/75">
                          {pillarName(pillar as never, sector)}
                        </span>
                        <span className="font-mono text-xs text-muted">{value} / 4</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {simulation ? (
        <section className="mt-14">
          <p className="eyebrow">02 · {checkCopy.impact.guestHeading}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {archetypes.map((type) => {
              const counts = simulation.by_type[type.id];
              const total =
                counts.never_heard +
                counts.heard_not_booked +
                counts.booked_happy +
                counts.booked_unhappy;
              const booked = counts.booked_happy + counts.booked_unhappy;
              return (
                <article key={type.id} className="card p-5">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2"
                      style={{ backgroundColor: type.colour }}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-xl">{type.label}</h3>
                  </div>
                  <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                    {total} of 100 · {booked} {profile.converted}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {narrative?.guest_reasons[type.id] ?? ""}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {money ? (
        <>
          <section className="mt-14">
            <p className="eyebrow">03 · {checkCopy.impact.worthHeading}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="paper p-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-dark">
                  {profile.money.perBookingLabel}
                </p>
                <p className="mt-2 font-serif text-3xl">{money.formatted.value_per_booking}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-dark">
                  {profile.money.perBookingNote}
                </p>
              </div>
              <div className="paper p-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-dark">
                  If all 100 {profile.converted}
                </p>
                <p className="mt-2 font-serif text-3xl">
                  {money.formatted.value_if_all_booked}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-dark">
                  {simulation
                    ? `${simulation.counts.booked_happy + simulation.counts.booked_unhappy} ${profile.converted} in this simulation, worth ${money.formatted.value_of_simulated_bookings}.`
                    : "The simulation is not running right now. This is arithmetic from your figures."}
                </p>
              </div>
              <div className="paper p-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-dark">
                  Gap in this simulation
                </p>
                <p className="mt-2 font-serif text-3xl">{money.formatted.gap}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-dark">
                  The value of the {profile.people} who did not {profile.converted}. A model
                  output, not a forecast.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-14">
            <p className="eyebrow">04 · {checkCopy.impact.yearHeading}</p>
            <div className="mt-5 grid gap-5 lg:grid-cols-12">
              <div className="paper p-6 lg:col-span-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-dark">
                  Annual revenue from your figures
                </p>
                <p className="mt-2 font-serif text-4xl">{money.formatted.annual_revenue}</p>
                {money.annual_room_nights ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted-dark">
                    About {money.annual_room_nights.toLocaleString("en-GB")} room nights a
                    year at {occupancyLabel(money.occupancy_band_used)} occupancy
                    {money.occupancy_defaulted ? ", defaulted because you chose I do not know" : ""}.
                  </p>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-muted-dark">
                    {profile.money.annualNote}
                  </p>
                )}
                {money.conversion ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted-dark">
                    About{" "}
                    {formatMoney(money.conversion.annual_revenue, money.conversion.target)} at the
                    National Bank of Ethiopia rate of {money.conversion.rate} on{" "}
                    {money.conversion.date}.
                  </p>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-muted-dark">
                    The {money.currency === "ETB" ? "dollar" : "birr"} equivalent is confirmed at
                    the National Bank of Ethiopia rate for the day the invoice is raised.
                  </p>
                )}
              </div>
              <div className="lg:col-span-7">
                <div className="paper p-6">
                  <p className="eyebrow-dark">The scale of one percent</p>
                  <div className="mt-4 divide-y divide-ink/10">
                    {[
                      ["1% of annual revenue", money.formatted.scale_1pct],
                      ["5% of annual revenue", money.formatted.scale_5pct],
                      ["10% of annual revenue", money.formatted.scale_10pct],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                        <span className="text-sm text-ink/75">{label}</span>
                        <span className="font-serif text-2xl">{value}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 border-t border-ink/15 pt-4 text-xs leading-relaxed text-muted-dark">
                    The Small assessment is {bandById("small").usdLabel} (
                    {bandById("small").etbLabel}). One percent of your annual revenue, from
                    the figures you entered, is {money.formatted.scale_1pct}. That is a comparison of
                    sizes, not a promise of return.
                  </p>
                </div>
              </div>
            </div>
            {simulation ? (
              <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
                In this simulation, {simulation.counts.never_heard + simulation.counts.heard_not_booked}{" "}
                of 100 potential {profile.people} did not {profile.converted}. This is a model
                result, not a forecast of your sales.
              </p>
            ) : null}
          </section>
        </>
      ) : (
        <section className="mt-14">
          <div className="card-brass p-6">
            <p className="font-serif text-2xl">Add your figures to see the money.</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              {checkCopy.impact.moneyMissing}
            </p>
            <Link href="/check" className="btn btn-brass mt-5">
              {checkCopy.impact.moneyMissingCta}
            </Link>
          </div>
        </section>
      )}

      <section className="mt-14">
        <p className="eyebrow">05 · {checkCopy.impact.leaksHeading}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {issues.map((issue, index) => (
            <article key={issue.pillar} className="card p-5">
              <p className="index-number">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-2xl">{pillarName(issue.pillar, sector)}</h3>
              <p className="mt-1 font-mono text-xs text-accent">
                {score.pillars[issue.pillar]} / 4
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{issue.what}</p>
              <p className="mt-3 border-t border-line-soft pt-3 text-xs leading-relaxed text-muted">
                {issue.why_guests_care}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="eyebrow">06 · {checkCopy.impact.actionsHeading}</p>
        <ol className="mt-5 space-y-4">
          {issues.map((issue, index) => (
            <li key={issue.pillar} className="flex gap-4 border-t border-line-soft pt-4">
              <span className="font-mono text-[0.62rem] text-accent">0{index + 1}</span>
              <div>
                <p className="font-serif text-xl">{pillarName(issue.pillar, sector)}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/80">
                  {issue.action_this_month}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <details className="card p-5">
          <summary className="cursor-pointer font-serif text-xl">
            {checkCopy.impact.assumptionsHeading}
          </summary>
          <div className="mt-5 grid gap-6 text-xs leading-relaxed text-muted md:grid-cols-2">
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-accent">
                Inputs used
              </p>
              <ul className="mt-2 space-y-1">
                <li>Business type: {sector ? profile.label : "not entered"}</li>
                <li>Currency: {business?.currency ?? "not entered"}</li>
                <li>
                  {profile.money.priceLabel}:{" "}
                  {business
                    ? formatMoney(business.price_or_spend, business.currency)
                    : "not entered"}
                </li>
                <li>
                  {profile.money.volumeLabel}: {volumeValue ?? "not entered"}
                </li>
                {sector === "hotel" ? (
                  <li>Occupancy: {occupancyLabel(money?.occupancy_band_used)}</li>
                ) : null}
                {money?.days_open_per_year ? (
                  <li>Days open: {money.days_open_per_year}</li>
                ) : null}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-accent">
                Model notes
              </p>
              <ul className="mt-2 space-y-1">
                <li>Starting mix: {mixLine}.</li>
                <li>Starting values are not measured. They are fixed for now.</li>
                <li>Same answers always produce the same 100 {profile.people}.</li>
                <li>Last calibration: {simulation?.calibrated_on ?? "not yet calibrated"}.</li>
                <li>The money figures are arithmetic from your inputs.</li>
              </ul>
            </div>
          </div>
        </details>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/check/result" className="btn btn-brass">
          {checkCopy.impact.resultCta}
        </Link>
        <Link href="/enquire?from=check" className="btn btn-ghost">
          Request a full assessment
        </Link>
      </div>
    </div>
  );
}
