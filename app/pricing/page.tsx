import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import {
  creditTerms,
  currencyLine,
  extras,
  paymentTerms,
  priceBands,
  shortfallRule,
  tierBuild,
  tierNote,
} from "@/content/pricing";
import { sectors, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Three fixed prices in US dollars for the seven-day assessment of a hotel, restaurant, clinic, real estate practice or event venue in Addis Ababa, with the extras and the payment terms.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Three sizes."
        accent="Fixed prices, printed before the first call."
        standfirst="Start with a fixed-price assessment for your size, in any of the sectors below. Anything beyond it is quoted once I know what your business looks like."
        mark="Pricing · 02"
      >
        <p className="max-w-2xl font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-muted">
          {currencyLine}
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

      <section className="section border-t border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="01 · The bands"
            heading="One week, one auditor, one price."
            lede="The band follows the size of the business, not the sector. The scope below is the scope in the agreement."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {priceBands.map((band, index) => (
              <article key={band.id} className="paper flex flex-col p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="index-number">0{index + 1}</p>
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                    {band.subtitle}
                  </p>
                </div>
                <h3 className="mt-4 font-serif text-4xl">{band.name}</h3>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono text-3xl text-accent">{band.usdLabel}</span>
                  <span className="font-mono text-xs text-muted">{band.etbLabel}</span>
                </p>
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
            {site.capacityLine} The Small scope is the default scope and is marked for confirmation
            in the proposal. The Medium and Large scopes follow the same structure.
          </p>
        </div>
      </section>

      <section className="section border-y border-line-soft">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="02 · Extras" heading="Beyond the band." />
            <ul className="mt-8 space-y-4">
              {extras.map((extra) => (
                <li key={extra.name} className="border-t border-line-soft pt-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-ink/80">{extra.name}</span>
                    <span className="whitespace-nowrap font-mono text-sm text-accent">
                      {extra.usdLabel}
                      <span className="ml-2 text-[0.65rem] text-muted">{extra.etbLabel}</span>
                    </span>
                  </div>
                  {extra.note ? (
                    <p className="mt-1 text-xs text-muted">{extra.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/check" className="link-arrow">
                Work your own scope out in the calculator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="card p-6">
                <h3 className="eyebrow">Payment</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink/80">
                  {paymentTerms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Invoiced in US dollars. Bank transfer, or the local equivalent agreed in the
                  proposal.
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

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="03 · Tier 2 and Tier 3"
            heading={tierNote}
            lede="The assessment fee is credited against either tier if you sign within 30 days of the report."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {tierBuild.map((tier) => (
              <div key={tier.name} className="card p-6">
                <h3 className="font-serif text-2xl">{tier.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{tier.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">
            The day rate is not published. It is stated in the proposal, with the partner costs
            and the management fee shown separately.
          </p>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-serif text-3xl">Not sure which band fits?</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/check" className="btn btn-brass">
              Take the Self-Check
            </Link>
            <Link href="/enquire" className="btn btn-ghost">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
