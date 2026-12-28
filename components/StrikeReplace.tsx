export function StrikeReplace({
  weak,
  strong,
  label,
  caption,
}: {
  weak: string;
  strong: string;
  label: string;
  caption?: string;
}) {
  return (
    <div className="sheet p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow-dark">{label}</p>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-dark">
          Before / after
        </span>
      </div>

      <div className="mt-7">
        <p className="font-serif text-xl leading-snug sm:text-2xl">
          <span className="sr-only">Struck through: </span>
          <del className="strike-line decoration-transparent">{weak}</del>
        </p>
      </div>

      <div className="mt-6 border-t border-ink/15 pt-6">
        <p className="eyebrow-dark">Rewritten as</p>
        <p className="mt-3 font-serif text-xl leading-snug sm:text-2xl">
          <span className="sr-only">Rewritten as: </span>
          <ins className="strike-rewrite no-underline">{strong}</ins>
        </p>
      </div>

      {caption ? (
        <p className="mt-7 border-t border-ink/15 pt-4 text-sm leading-relaxed text-muted-dark">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
