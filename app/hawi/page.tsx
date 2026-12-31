import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { StudioPortrait } from "@/components/StudioPortrait";
import { hawiPage } from "@/content/copy/hawi";
import { sectors, site } from "@/content/site";
import ukProof from "@/content/uk-proof.json";

export const metadata: Metadata = {
  title: "Hawi Kumsa",
  description:
    "Hawi Kumsa, Founder & Principal Consultant of Lucid Elegance. Twenty-six years in the United Kingdom, sixteen of them in London from 2010 to 2026, now advising and assessing businesses, organisations and brand-led programmes in Addis Ababa.",
};

export default function HawiPage() {
  return (
    <>
      <section className="border-b border-line-soft">
        <div className="shell grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <PageHero
              embedded
              eyebrow={hawiPage.eyebrow}
              title={hawiPage.heading}
              standfirst={hawiPage.standfirst}
              mark="Hawi · 04"
            >
              <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-accent">
                {hawiPage.title}
              </p>
            </PageHero>
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <StudioPortrait priority />
            <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
              {hawiPage.portraitCaption}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/enquire" className="btn btn-brass">
                Book a 15-minute briefing
              </Link>
              <Link href="/method" className="btn btn-ghost">
                Read the method
              </Link>
            </div>
            <p className="mt-5 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
              <a
                className="link-underline"
                href={site.linkedinHref}
                rel="me noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
            </p>
            <p className="mt-3 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
              {site.capacityLine}
            </p>
          </div>
        </div>
      </section>

      <section className="section border-b border-line-soft">
        <div className="shell">
          <div className="grid gap-8 sm:grid-cols-3">
            {hawiPage.facts.map((fact) => (
              <div key={fact.unit} className="border-t border-line pt-5">
                <p className="font-serif text-6xl leading-none text-accent">{fact.figure}</p>
                <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink">
                  {fact.unit}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{fact.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">The letter</p>
            <h2 className="heading mt-4">{hawiPage.letterHeading}</h2>
            <ul className="mt-7 space-y-2">
              {sectors.map((sector) => (
                <li
                  key={sector}
                  className="flex gap-3 text-xs leading-relaxed text-muted"
                >
                  <span className="mt-1.5 h-px w-4 shrink-0 bg-brass" aria-hidden="true" />
                  {sector}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <div className="paper p-7 sm:p-10">
              <div className="space-y-5 font-serif text-lg leading-relaxed text-ink/90 sm:text-xl">
                {hawiPage.letter.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-8 border-t border-ink/15 pt-6 font-serif text-2xl italic">
                {hawiPage.signature}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line-soft">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">The record</p>
            <h2 className="heading mt-4">{hawiPage.recordHeading}</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Roles as held, in London, 2010 to 2026. No employer is described beyond the public
              record and the reference on file.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="timeline">
              {hawiPage.timeline.map((entry) => (
                <div key={`${entry.period}-${entry.role}`} className="timeline-node">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-accent">
                    {entry.period}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">{entry.role}</h3>
                  <p className="mt-1 text-sm text-ink/70">
                    {entry.place} · {entry.area}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{entry.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="eyebrow">Education</h3>
                <ul className="mt-4 space-y-4">
                  {hawiPage.education.map((entry) => (
                    <li key={entry.award} className="border-t border-line-soft pt-3">
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                        {entry.period}
                      </p>
                      <p className="mt-1 font-serif text-lg">{entry.award}</p>
                      <p className="text-sm text-ink/70">{entry.place}</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{entry.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow">Training</h3>
                <ul className="mt-4 space-y-3">
                  {hawiPage.training.map((entry) => (
                    <li
                      key={entry}
                      className="border-t border-line-soft pt-3 text-sm text-ink/75"
                    >
                      {entry}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-line-soft pt-3 text-sm text-ink/75">
                  {hawiPage.conferences}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <p className="eyebrow">How I work</p>
          <h2 className="heading mt-4">{hawiPage.howIWorkHeading}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {hawiPage.howIWork.map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line-soft">
        <div className="shell">
          <p className="eyebrow">Verified credentials</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {(ukProof.credentials as string[]).map((credential) => (
              <li key={credential} className="flex gap-3 border-t border-line-soft pt-3 text-sm">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                <span className="text-ink/80">{credential}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
