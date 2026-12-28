export function PageHero({
  eyebrow,
  title,
  accent,
  standfirst,
  mark,
  children,
  embedded = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  standfirst?: string;
  mark?: string;
  children?: React.ReactNode;
  embedded?: boolean;
}) {
  const content = (
    <>
      <div className="page-hero-top">
        <p className="eyebrow">{eyebrow}</p>
        {mark ? (
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted">
            {mark}
          </p>
        ) : null}
      </div>

      <div className="page-hero-grid">
        <div>
          <h1 className="display">
            {title}
            {accent ? (
              <>
                <br />
                <span className="page-hero-accent">{accent}</span>
              </>
            ) : null}
          </h1>
          {standfirst ? <p className="lede mt-7 max-w-2xl">{standfirst}</p> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>

        <div className="page-hero-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </>
  );

  if (embedded) {
    return <div className="page-hero-embedded">{content}</div>;
  }

  return (
    <section className="page-hero">
      <div className="shell">{content}</div>
    </section>
  );
}
