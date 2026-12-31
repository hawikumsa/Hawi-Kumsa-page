import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { References } from "@/components/References";
import { ScoreDial } from "@/components/ScoreDial";
import { SectionHeading } from "@/components/SectionHeading";
import ledgerFile from "@/content/proof-ledger.json";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Proof",
  description:
    "The published self-audit of lucidelegance.et: twenty-seven findings dated 5 December 2026, one closed, one met and twenty-five scheduled, with an illustrative specimen report and the references that carry recorded consent.",
};

interface LedgerFinding {
  id: number;
  standard: string;
  severity: string;
  observed: string;
  where: string;
  owner: string;
  week: string;
  status: string;
  date: string;
}

interface Ledger {
  status: string;
  audited_on: string;
  standard: string;
  note: string;
  tally: { total: number; closed: number; met: number; scheduled: number };
  findings: LedgerFinding[];
}

const ledger = ledgerFile as Ledger;

const samplePillars = [
  ["One clear story", 3],
  ["Online first impression", 2],
  ["Reviews and reputation", 2],
  ["Pricing and enquiries", 1],
  ["Food and menu", 3],
  ["Customer experience and standards", 2],
  ["Team and ownership", 2],
  ["Systems and numbers", 1],
] as const;

const severityClass = (severity: string) =>
  severity === "Critical" ? "text-danger-on-paper" : "text-ink/70";

export default function ProofPage() {
  return (
    <>
      <PageHero
        eyebrow="Proof"
        title="I audited my own site first."
        standfirst="The method I bring to clients is the method I use on my own work. This page records what was wrong, what changed and what was deliberately left. It also shows a specimen report, so the shape of the document is public before anyone commissions one."
        mark="Proof · 03"
      >
        <p className="max-w-2xl font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-muted">
          Self-audit of lucidelegance.et · {new Date(ledger.audited_on).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 border-y border-line py-8 sm:grid-cols-4">
            {[
              { figure: String(ledger.tally.total), label: "findings recorded" },
              { figure: String(ledger.tally.closed), label: "closed" },
              { figure: String(ledger.tally.met), label: "met" },
              { figure: String(ledger.tally.scheduled), label: "scheduled" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-serif text-5xl leading-none text-accent">{item.figure}</p>
                <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{ledger.note}</p>
        </div>
      </section>

      <section className="section border-y border-line-soft">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">01 · How the ledger works</p>
            <h2 className="heading mt-4">Recorded, not remembered.</h2>
            <div className="mt-7 space-y-4 text-sm leading-relaxed text-ink/80">
              <p>
                <strong className="font-medium">1. Collect.</strong> Every route, form, link,
                heading and sentence is checked against the brief.
              </p>
              <p>
                <strong className="font-medium">2. Record.</strong> Each finding gets a number, a
                standard, a severity, the place it was seen and a date. No finding is softened.
              </p>
              <p>
                <strong className="font-medium">3. Fix or leave.</strong> A finding is closed, met,
                or scheduled with the week it is workable against. The reason stays beside it.
              </p>
              <p>
                <strong className="font-medium">4. Publish.</strong> The ledger stays public,
                including the unfinished parts.
              </p>
            </div>
            <div className="card-brass mt-8 p-5">
              <p className="text-sm leading-relaxed text-ink/80">
                The same method is used on a client assessment. The difference is that a client
                report also includes the unannounced visit and the rewrites, and stays private.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="space-y-4">
              {ledger.findings.map((finding) => (
                <li key={finding.id} className="card p-5">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <span className="index-number">
                      {String(finding.id).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-mono text-[0.58rem] uppercase tracking-[0.14em] ${severityClass(
                        finding.severity,
                      )}`}
                    >
                      {finding.severity}
                    </span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                      {finding.standard}
                    </span>
                    <span className="ml-auto flex items-center gap-3">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                        Week {finding.week}
                      </span>
                      <span
                        className={`font-mono text-[0.58rem] uppercase tracking-[0.14em] ${
                          finding.status === "scheduled" ? "text-muted-dark" : "text-accent"
                        }`}
                      >
                        {finding.status}
                      </span>
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85">{finding.observed}</p>
                  <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                    {finding.where}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
              {ledger.findings.length} rows · owner {ledger.findings[0]?.owner ?? "Founder"} ·
              statuses updated as the work lands
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="02 · Specimen report"
            heading="An Illustrative Standard Specimen."
            lede="The scorecard below is a specimen built to show the shape of a report for a single-location property. It is not a client result and not a benchmark."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="paper p-7 lg:col-span-4">
              <ScoreDial total={16} bandLabel="Uneven" />
              <p className="mt-4 text-center font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-dark">
                Specimen score · 16 of 32
              </p>
              <p className="mt-6 border-t border-ink/15 pt-4 text-sm leading-relaxed text-ink/75">
                The band is uneven: good foundations, but delivery varies. The gaps are fixable,
                and an assessment would show exactly where.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="paper p-7">
                <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {samplePillars.map(([name, score]) => (
                    <div
                      key={name}
                      className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2"
                    >
                      <span className="font-serif text-lg">{name}</span>
                      <span className="font-mono text-sm tabular-nums">{score}/4</span>
                    </div>
                  ))}
                </div>
                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {[
                    ["Pricing and enquiries", "One rate, one currency and a total before payment."],
                    ["Systems and numbers", "One page for occupancy, rate and enquiry sources."],
                    ["Online first impression", "The address, map and WhatsApp in the first screen."],
                  ].map(([title, action]) => (
                    <div key={title} className="border-t border-ink/15 pt-3">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted-dark">
                        Action this month
                      </p>
                      <p className="mt-1 font-serif text-lg leading-snug">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink/70">{action}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                Illustrative Standard Specimen · not a client result
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="03 · References"
            heading="Names only with consent."
            lede="A name appears only when the written consent is on file, and a quote only when the wording is approved."
          />
          <div className="mt-10">
            <References />
          </div>
          <p className="mt-8 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
            {site.capacityLine}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/check" className="btn btn-brass">
              Take the Self-Check
            </Link>
            <Link href="/method" className="btn btn-ghost">
              Read the method
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
