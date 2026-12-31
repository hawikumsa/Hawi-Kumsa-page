import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { methodPage } from "@/content/copy/method";
import {
  advisoryNote,
  creditTerms,
  paymentTerms,
  scopeBands,
  scopeExtras,
  scopeNote,
  shortfallRule,
} from "@/content/pricing";
import { sectors, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Engagements",
  description:
    "Two ways to work with Lucid Elegance in Addis Ababa: advisory in four phases for organisations, public-facing initiatives and brand-led programmes, or a fixed-scope seven-day assessment for single-site businesses. Every fee is quoted in the written proposal.",
};

export default function EngagementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Engagements"
        title="Two ways to work."
        accent="One standard."
        standfirst="Advisory in four phases for organisations, public-facing initiatives and brand-led programmes, or a fixed-scope assessment for single-site businesses. Every fee is quoted in writing after a short briefing, so the scope, the fee and what you receive are agreed before anything starts."
        mark="Engagements · 02"
      >
        <p className="max-w-2xl font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-muted">
          Where a project needs film, translation or design specialists, they are named in the
          proposal before work starts.
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <p className="eyebrow">Who this is for</p>
          <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => (
              <li
                key={sector}
                className="flex gap-3 border-t border-line-soft pt-2 text-sm text-ink/80"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-brass" aria-hidden="true" />
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="advisory" className="section border-t border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="01 · The advisory"
            heading="Four phases, written to be handed over."
            lede={methodPage.advisoryIntro}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {methodPage.advisoryPhases.map((phase) => (
              <article key={phase.title} className="card p-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                  {phase.step}
                </p>
                <h3 className="mt-2 font-serif text-2xl">{phase.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{phase.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <p className="text-sm leading-relaxed text-ink/80 lg:col-span-7">
              {methodPage.advisoryOutputs}
            </p>
            <div className="lg:col-span-5">
              <div className="card-brass p-5">
                <p className="text-sm leading-relaxed text-ink/80">{advisoryNote}</p>
              </div>
              <Link href="/method#advisory" className="link-arrow mt-5">
                Read the full method
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="assessment" className="section border-y border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="02 · The assessment"
            heading="Three sizes. One week."
            lede="The band follows the size of the business or initiative, not the sector. The scope below is the scope in the agreement; the fee is stated in the written proposal."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {scopeBands.map((band, index) => (
              <article key={band.id} className="paper flex flex-col p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="index-number">0{index + 1}</p>
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                    {band.subtitle}
                  </p>
                </div>
                <h3 className="mt-4 font-serif text-4xl">{band.name}</h3>
                <div className="mt-7 border-t border-ink/12 pt-5">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">
                    Fits
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{band.fits}</p>
                </div>
                <div className="mt-5 border-t border-ink/12 pt-5">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">
                    Included scope
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{band.scope}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">
            {scopeNote} {site.capacityLine}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="03 · Optional additions" heading="Beyond the band." />
            <ul className="mt-8 space-y-4">
              {scopeExtras.map((extra) => (
                <li key={extra.id} className="border-t border-line-soft pt-3">
                  <p className="text-sm text-ink/80">{extra.label}</p>
                  {extra.note ? (
                    <p className="mt-1 text-xs text-muted">{extra.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-muted">
              None of these is required. Each is itemised in the written proposal so you can see
              exactly what is included before anything starts.
            </p>
            <div className="mt-8">
              <Link href="/check" className="link-arrow">
                Take the Self-Check first
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading eyebrow="04 · How the fee is set" heading="One page, before anything starts." />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="card p-6">
                <h3 className="eyebrow">Payment</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink/80">
                  {paymentTerms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Invoices are raised in US dollars, or the local equivalent agreed in the
                  proposal. Bank transfer, or the equivalent agreed in the proposal.
                </p>
              </div>
              <div className="card p-6">
                <h3 className="eyebrow">Credit</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/80">{creditTerms}</p>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {site.replyPromise}
                </p>
              </div>
            </div>
            <div className="card-brass mt-5 p-6">
              <h3 className="eyebrow">The shortfall rule</h3>
              <p className="mt-3 font-serif text-xl leading-snug">{shortfallRule}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-serif text-3xl">Four phases, or three sizes. Start with a conversation.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-brass">
              Book a briefing
            </Link>
            <Link href="/check" className="btn btn-ghost">
              Take the Self-Check
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
