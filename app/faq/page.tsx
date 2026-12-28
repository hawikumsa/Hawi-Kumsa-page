import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { faqPage } from "@/content/copy/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers for owners and managers of boutique and luxury hotels, restaurants and cafés, private clinics and wellness centres, real-estate developers and brokerages, and event and conference venues in Addis Ababa: how the assessment runs, what it costs and what happens after.",
};

const sectionEyebrows = ["01 · What it is", "02 · How it runs", "03 · Costs and next steps"];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow={faqPage.eyebrow}
        title={faqPage.heading}
        standfirst={faqPage.standfirst}
        mark={faqPage.mark}
      />

      {faqPage.sections.map((section, index) => (
        <section
          key={section.title}
          className={
            index === 1 ? "section border-y border-line-soft" : "section"
          }
        >
          <div className="shell">
            <SectionHeading
              eyebrow={sectionEyebrows[index]}
              heading={section.title}
            />
            <div className="mt-10 max-w-3xl">
              {section.items.map((item) => (
                <details key={item.question} className="faq">
                  <summary>{item.question}</summary>
                  <p className="max-w-3xl pb-6 text-sm leading-relaxed text-ink/75">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section-tight border-t border-line-soft">
        <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-serif text-3xl">Still deciding? Start with ten quiet minutes.</p>
            <Link href="/proof" className="link-arrow mt-4">
              Read the self-audit
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/check" className="btn btn-brass">
              Take the Self-Check
            </Link>
            <Link href="/enquire" className="btn btn-ghost">
              Book a briefing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
