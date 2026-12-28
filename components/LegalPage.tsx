import Link from "next/link";
import { legalDraftLabel } from "@/content/site";
import type { LegalDocument } from "@/content/copy/legal";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <>
      <section className="border-b border-line-soft">
        <div className="shell py-14 lg:py-20">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">Legal</p>
            <span className="border border-danger/60 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-danger-on-paper">
              {legalDraftLabel}
            </span>
          </div>
          <h1 className="display-sm mt-5 max-w-3xl">{document.title}</h1>
          <p className="lede mt-6 max-w-2xl">{document.intro}</p>
          <p className="mt-5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
            Updated {document.updated}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="eyebrow">On this page</p>
              <ol className="mt-4 space-y-2">
                {document.sections.map((section, index) => (
                  <li key={section.heading} className="flex gap-2 text-xs text-muted">
                    <span className="font-mono text-[0.58rem] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.heading}</span>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="lg:col-span-9">
            <div className="paper p-7 sm:p-10">
              {document.sections.map((section, index) => (
                <section
                  key={section.heading}
                  className={index === 0 ? "" : "mt-8 border-t border-ink/15 pt-6"}
                >
                  <h2 className="font-serif text-2xl">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="mt-3 text-sm leading-relaxed text-ink/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="mt-3 space-y-2">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-ink/50" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
              <p className="mt-8 border-t border-ink/15 pt-4 text-xs leading-relaxed text-muted-dark">
                This page is a draft and is labelled for legal review. It is not legal advice.
                Questions: <a className="underline" href="mailto:hawi@lucidelegance.et">hawi@lucidelegance.et</a>.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/privacy" className="link-arrow">
                Privacy
              </Link>
              <Link href="/terms" className="link-arrow">
                Terms
              </Link>
              <Link href="/cookies" className="link-arrow">
                Cookies
              </Link>
              <Link href="/nda" className="link-arrow">
                NDA
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
