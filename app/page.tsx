import type { Metadata } from "next";
import Link from "next/link";
import { FAQ } from "@/components/FAQ";
import { Glossary } from "@/components/Glossary";
import { HeroCollage } from "@/components/story/HeroCollage";
import { StoryStage } from "@/components/story/StoryStage";
import { StoryArtifact } from "@/components/story/StoryArtifact";
import { GuestMosaic } from "@/components/story/GuestMosaic";
import { QuickLead } from "@/components/leads/QuickLead";
import { References } from "@/components/References";
import { ScopeBuilder } from "@/components/ScopeBuilder";
import { SectionHeading } from "@/components/SectionHeading";
import { StudioPortrait } from "@/components/StudioPortrait";
import { StandardsCards } from "@/components/StandardsCards";
import {
  advisorySection,
  diaspora,
  engagementsSection,
  enquireSection,
  hero,
  proofSection,
  selfCheckSection,
  twoDoors,
  whatWeDo,
} from "@/content/copy/home";
import {
  storyChapters,
  storyClosing,
  storyInterlude,
  storyIntro,
  storyProcess,
  storySimulation,
} from "@/content/copy/story";
import { capabilities } from "@/content/capabilities";
import { methodPage } from "@/content/copy/method";
import { scopeNote } from "@/content/pricing";
import { site } from "@/content/site";
import { standards } from "@/content/standards";

export const metadata: Metadata = {
  title: "Lucid Elegance · Brand, market and launch advisory",
  description:
    "Lucid Elegance is the independent brand, market and launch advisory practice of Hawi Kumsa in Addis Ababa: research-led advisory for organisations, public-facing initiatives and brand-led programmes, and a seven-day external assessment for single-site businesses. London standards, applied locally.",
};

const illustrativeScores = [2, 3, 1, 2, 4, 2, 3, 2];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="story-hero">
        <div className="story-hero-rule" aria-hidden="true" />
        <div className="shell grid gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-6 lg:pr-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <p className="eyebrow">{hero.eyebrow}</p>
            </div>
            <h1 className="hero-display mt-7">
              <span className="hero-line">{hero.headlineLines[0]}</span>
              <span className="hero-line hero-line-em">{hero.headlineLines[1]}</span>
            </h1>
            <p className="lede mt-8 max-w-xl">{hero.subheadline}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={hero.primaryCta.href} className="btn btn-brass">
                {hero.primaryCta.label}
              </Link>
              <Link href={hero.secondaryCta.href} className="btn btn-ghost">
                {hero.secondaryCta.label}
              </Link>
            </div>
            <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              {hero.reassurance}
            </p>

            <a href="#work" className="scroll-cue mt-14">
              <span>{hero.scrollCue}</span>
              <span className="scroll-cue-line" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <HeroCollage />
          </div>
        </div>

        <div className="standards-strip">
          <div className="shell standards-strip-inner">
            {standards.map((standard) => (
              <span key={standard.id} className="standards-strip-item">
                <span className="standards-strip-number">{standard.order}</span>
                {standard.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Two ways to work                                                  */}
      {/* ---------------------------------------------------------------- */}
      <section id="work" className="section border-b border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow={twoDoors.eyebrow}
            heading={twoDoors.heading}
            lede={twoDoors.lede}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {twoDoors.doors.map((door) => (
              <article key={door.id} className="paper flex flex-col p-7 sm:p-9">
                <p className="eyebrow-dark">{door.eyebrow}</p>
                <h3 className="mt-4 font-serif text-3xl">{door.audience}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink/80">{door.body}</p>
                <Link href={door.cta.href} className="link-arrow mt-7 self-start">
                  {door.cta.label}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Capabilities                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="section border-b border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow={capabilities.eyebrow}
            heading={capabilities.heading}
            lede={capabilities.lede}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.items.map((item, index) => (
              <article key={item.title} className="card p-6">
                <p className="index-number">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">
            {capabilities.note}
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The advisory arc                                                  */}
      {/* ---------------------------------------------------------------- */}
      <section className="section border-b border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow={advisorySection.eyebrow}
            heading={advisorySection.heading}
            lede={advisorySection.lede}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-ink/80">
              {methodPage.advisoryOutputs}
            </p>
            <Link href={advisorySection.linkHref} className="link-arrow self-start md:self-auto">
              {advisorySection.linkLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Process                                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow={storyProcess.eyebrow}
            heading={storyProcess.heading}
            lede={storyProcess.standfirst}
          />

          <div className="process-grid">
            {storyProcess.steps.map((step) => (
              <article key={step.number} className="process-step">
                <div className="process-step-head">
                  <span className="font-serif text-5xl text-accent">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {step.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="paper p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-ink/15 pb-4">
                <p className="eyebrow-dark">Illustrative scorecard</p>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">
                  Illustrative Standard Specimen
                </p>
              </div>
              <div className="mt-6 space-y-3">
                {illustrativeScores.map((value, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[1fr_auto] items-center gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.6rem] text-muted-dark">
                        0{index + 1}
                      </span>
                      <span className="h-2 w-full bg-ink/10">
                        <span
                          className="block h-2 bg-ink"
                          style={{ width: `${(value / 4) * 100}%` }}
                        />
                      </span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-ink">
                      {value}/4
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-ink/15 pt-4 text-xs leading-relaxed text-muted-dark">
                An Illustrative Standard Specimen: the shape of a scorecard for a single-site
                business. It is not a client result.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {whatWeDo.points.map((point) => (
                  <div key={point.title} className="card p-5">
                    <h3 className="font-serif text-xl">{point.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {point.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The guest story                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section id="story" className="story-wrap">
        <div className="shell">
          <div className="story-intro">
            <p className="eyebrow-dark">{storyIntro.eyebrow}</p>
            <h2 className="display-sm mt-4 max-w-3xl">{storyIntro.heading}</h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75">
              {storyIntro.standfirst}
            </p>
          </div>

          <div className="story-layout">
            <div className="story-text">
              {storyChapters.map((chapter, index) => (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  className="story-chapter"
                  data-story-chapter={index}
                >
                  <div className="story-chapter-label">
                    <span>Chapter {chapter.number}</span>
                    <span>{chapter.time}</span>
                  </div>
                  <h3 className="story-chapter-title">{chapter.title}</h3>
                  <p className="story-chapter-standard">
                    Standard · {chapter.standard}
                  </p>
                  <p className="story-chapter-body">{chapter.body}</p>
                  <p className="story-finding">
                    <span className="story-finding-mark" aria-hidden="true" />
                    {chapter.finding}
                  </p>
                  <div className="story-inline-artifact lg:hidden">
                    <StoryArtifact kind={chapter.artifact} />
                  </div>
                </article>
              ))}
            </div>

            <aside className="story-aside">
              <div className="story-aside-inner">
                <StoryStage />
              </div>
            </aside>
          </div>

          <p className="story-note">{storyIntro.note}</p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Interlude                                                         */}
      {/* ---------------------------------------------------------------- */}
      <section className="interlude on-dark">
        <div className="shell">
          <div className="interlude-grid">
            <div>
              <p className="eyebrow">{storyInterlude.eyebrow}</p>
              <h2 className="display-sm mt-4 max-w-2xl">
                {storyInterlude.heading}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75">
                {storyInterlude.body}
              </p>
            </div>
            <div className="interlude-facts">
              {storyInterlude.facts.map((fact) => (
                <div key={fact.unit} className="interlude-fact">
                  <p className="font-serif text-6xl leading-none text-accent">
                    {fact.figure}
                  </p>
                  <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-paper">
                    {fact.unit}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {fact.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Standards                                                         */}
      {/* ---------------------------------------------------------------- */}
      <section className="section border-y border-line-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="06 · The five standards"
            heading="Five behaviours a customer can feel."
            lede="Every finding in an assessment is tied to one of these. Open a card to see the benchmark scenario: one failing example and one passing one, drawn from a clinic, a property viewing, a restaurant booking and a hotel stay."
          />
          <div className="mt-12">
            <StandardsCards />
          </div>
          <div className="mt-10">
            <Link href="/method" className="link-arrow">
              See the standards in full
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Self-Check and simulation                                         */}
      {/* ---------------------------------------------------------------- */}
      <section className="paper-band">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow-dark">{storySimulation.eyebrow}</p>
              <h2 className="heading mt-4 text-ink">{storySimulation.heading}</h2>
              <p className="mt-6 text-base leading-relaxed text-ink/75">
                {storySimulation.standfirst}
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {selfCheckSection.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-3 border-t border-ink/15 pt-3 text-sm"
                  >
                    <span className="font-mono text-[0.62rem] text-accent">
                      0{index + 1}
                    </span>
                    <span className="text-ink/80">{step}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-md text-xs leading-relaxed text-muted-dark">
                {selfCheckSection.note}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/check" className="btn btn-dark">
                  {storySimulation.cta}
                </Link>
                <Link href="/method" className="btn btn-paper-ghost">
                  {storySimulation.secondaryCta}
                </Link>
              </div>
              <p className="mt-5 max-w-md text-xs leading-relaxed text-muted-dark">
                {storySimulation.note}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="mosaic-card">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-dark">
                    {storySimulation.sampleLabel}
                  </p>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-accent">
                    100 guests
                  </p>
                </div>
                <div className="mt-6">
                  <GuestMosaic />
                </div>
                <p className="mt-6 border-t border-ink/15 pt-4 text-xs leading-relaxed text-muted-dark">
                  {storySimulation.sampleNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Proof                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">{proofSection.eyebrow}</p>
              <h2 className="display-sm mt-4">{proofSection.heading}</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink/75">
                {proofSection.body}
              </p>
              <Link href={proofSection.href} className="link-arrow mt-6">
                {proofSection.linkLabel}
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <p className="eyebrow">The ledger</p>
              <p className="mt-3 font-serif text-2xl">
                Twenty-seven findings, kept public.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Twenty-seven findings against my own business, recorded on 5 December 2026. One is
                closed, one is met, and twenty-five are scheduled with a week against each. The
                ledger is public, including the unfinished parts.
              </p>
            </div>
            <References />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The letter                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section className="section border-y border-line-soft">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <StudioPortrait />
            <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
              {diaspora.portraitCaption}
            </p>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <p className="eyebrow">{diaspora.eyebrow}</p>
            <h2 className="heading mt-4">{diaspora.heading}</h2>
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-ink/80">
              {diaspora.paragraphs.slice(0, 3).map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 font-serif text-2xl italic text-accent">
              {diaspora.signature}
            </p>
            <Link href={diaspora.href} className="link-arrow mt-6">
              {diaspora.linkLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Engagements                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={engagementsSection.eyebrow}
              heading={engagementsSection.heading}
              lede={engagementsSection.lede}
            />
            <Link href={engagementsSection.link.href} className="link-arrow">
              {engagementsSection.link.label}
            </Link>
          </div>

          <div className="mt-10">
            <ScopeBuilder />
          </div>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">
            {scopeNote} {site.capacityLine}
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ                                                               */}
      {/* ---------------------------------------------------------------- */}
      <section className="section border-y border-line-soft">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">11 · Questions</p>
            <h2 className="heading mt-4">The questions worth asking first.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              A{" "}
              <Glossary
                term="burning issue"
                definition="A problem that is costing you customers or money now."
              />{" "}
              is the unit the report works in. Three of them, one action each.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The full{" "}
              <Glossary
                term="assessment"
                definition="A full look at your business from the outside, with a written report and a plan."
              />{" "}
              takes seven working days and one visit.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FAQ limit={4} />
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link href="/faq" className="link-arrow">
                All nine answers
              </Link>
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                Nine questions on the FAQ page
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Closing and lead capture                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="paper-band">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow-dark">{storyClosing.eyebrow}</p>
              <h2 className="display-sm mt-4 text-ink">{storyClosing.heading}</h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75">
                {storyClosing.standfirst}
              </p>

              <div className="mt-8 border-t border-ink/15 pt-6">
                <div className="flex flex-wrap gap-3">
                  <Link href={enquireSection.cta.href} className="btn btn-dark">
                    {enquireSection.cta.label}
                  </Link>
                  <a
                    href={site.whatsapp.href}
                    className="btn btn-paper-ghost"
                    rel="noreferrer"
                    target="_blank"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="border-t border-ink/15 pt-3">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                    Desk
                  </p>
                  <p className="mt-1 text-sm text-ink/75">{site.deskHours}</p>
                </div>
                <div className="border-t border-ink/15 pt-3">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                    Reply
                  </p>
                  <p className="mt-1 text-sm text-ink/75">{site.replyPromise}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="lead-card">
                <p className="eyebrow-dark">{storyClosing.formHeading}</p>
                <div className="mt-5">
                  <QuickLead />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
