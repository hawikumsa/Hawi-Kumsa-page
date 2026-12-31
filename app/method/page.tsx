import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { methodPage } from "@/content/copy/method";
import { standards } from "@/content/standards";

export const metadata: Metadata = {
  title: "Method",
  description:
    "The five standards, the four-phase advisory arc for organisations, public-facing initiatives and brand-led programmes, and the seven working days of an assessment in Addis Ababa.",
};

export default function MethodPage() {
  return (
    <>
      <PageHero
        eyebrow={methodPage.eyebrow}
        title={methodPage.heading}
        standfirst={methodPage.standfirst}
        mark="Method · 01"
      />

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="01 · The standards"
            heading={methodPage.standardsHeading}
            lede={methodPage.standardsIntro}
          />
          <div className="mt-12 space-y-5">
            {standards.map((standard) => (
              <article key={standard.id} className="card grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
                <div className="lg:col-span-3">
                  <p className="index-number">{standard.order}</p>
                  <h2 className="mt-3 font-serif text-3xl">{standard.name}</h2>
                  <p className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                    Measure
                  </p>
                  <p className="mt-1 font-serif text-xl text-accent">{standard.measure}</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                    {standard.sector}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-ink/85">{standard.test}</p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="border-t border-danger/40 pt-3">
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-danger-on-paper">
                        Failing example
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">
                        {standard.failing}
                      </p>
                    </div>
                    <div className="border-t border-accent/40 pt-3">
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                        Passing example
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">
                        {standard.passing}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted">
                    Benchmark scenario · written to show the standard
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="advisory" className="section border-y border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="02 · The advisory arc"
            heading={methodPage.advisoryHeading}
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
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/80">
            {methodPage.advisoryOutputs}
          </p>
        </div>
      </section>

      <section id="week" className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">03 · The week</p>
            <h2 className="heading mt-4">{methodPage.weekHeading}</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">{methodPage.weekIntro}</p>
            <div className="card-brass mt-8 p-5">
              <p className="text-sm leading-relaxed text-ink/80">{methodPage.visitNote}</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="timeline">
              {methodPage.week.map((day) => (
                <div key={day.days} className="timeline-node">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-accent">
                    {day.days}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">{day.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">
                    {day.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line-soft">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">04 · Assessment scope</p>
            <h2 className="heading mt-4">{methodPage.scopeHeading}</h2>
            <ul className="mt-7 space-y-3">
              {methodPage.scope.map((item) => (
                <li key={item} className="flex gap-3 border-t border-line-soft pt-3 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                  <span className="text-ink/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">05 · Out of scope</p>
            <h2 className="heading mt-4">What this is not.</h2>
            <ul className="mt-7 space-y-3">
              {methodPage.outOfScope.map((item) => (
                <li key={item} className="flex gap-3 border-t border-line-soft pt-3 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-muted" aria-hidden="true" />
                  <span className="text-ink/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-serif text-3xl">Start with a fifteen-minute briefing.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-brass">
              Book a briefing
            </Link>
            <Link href="/engagements" className="btn btn-ghost">
              See the engagements
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
