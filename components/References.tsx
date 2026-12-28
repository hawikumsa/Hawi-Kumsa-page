import referencesFile from "@/content/references.json";
import type { Reference } from "@/lib/types";

const references = referencesFile.references as Reference[];

export function References({ compact = false }: { compact?: boolean }) {
  const published = references.filter((reference) => reference.consent_recorded_on);

  if (published.length === 0) {
    return (
      <div className="card-brass p-6">
        <p className="eyebrow">References</p>
        <p className="mt-3 font-serif text-2xl">No name appears here without consent.</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Written references from the two named projects are being collected. When a
          reference is on file, it appears here with the wording that person approved.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid gap-5 ${compact ? "" : "md:grid-cols-2"}`}>
      {published.map((reference) => (
        <figure key={reference.company} className="card p-6">
          <blockquote className="font-serif text-2xl leading-snug">
            {reference.quote ?? `${reference.role}, ${reference.company}.`}
          </blockquote>
          <figcaption className="mt-5 border-t border-line-soft pt-4">
            <p className="font-serif text-lg">{reference.name}</p>
            <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
              {reference.role}, {reference.company}
            </p>
            {reference.link_approved && reference.link ? (
              <a
                href={reference.link}
                className="link-arrow mt-3 inline-flex"
                rel="noreferrer"
                target="_blank"
              >
                Visit
              </a>
            ) : null}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
