import { StrikeReplace } from "@/components/StrikeReplace";
import { heroCollage } from "@/content/copy/home";

export function HeroCollage() {
  const { tracker, roadmap, rewrite, note } = heroCollage;

  return (
    <div className="hero-collage">
      <div className="hero-float hero-float-a">
        <div className="hero-phone">
          <div className="hero-phone-head">
            <span className="hero-phone-dot" aria-hidden="true" />
            <p>{tracker.label}</p>
            <span>{tracker.wave}</span>
          </div>
          <dl className="mt-1">
            {tracker.rows.map((row) => (
              <div
                key={row.name}
                className="flex items-baseline justify-between gap-3 border-b border-ink/10 py-2 last:border-b-0"
              >
                <dt className="text-sm text-ink/75">{row.name}</dt>
                <dd className="font-mono text-xs tabular-nums">
                  <span className="text-muted-dark">{row.first}</span>
                  <span className="mx-1.5 text-accent" aria-hidden="true">
                    →
                  </span>
                  <span className="sr-only">to</span>
                  <span className="text-ink">{row.second}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="hero-phone-stamp">{tracker.stamp}</p>
        </div>
      </div>

      <div className="hero-float hero-float-b">
        <div className="hero-menu">
          <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-muted-dark">
            {roadmap.label}
          </p>
          <ul className="mt-2 border-y border-ink/15 py-1">
            {roadmap.rows.map((item) => (
              <li
                key={item.step}
                className="flex items-baseline justify-between gap-2 py-1.5"
              >
                <span className="text-[0.76rem] leading-snug text-ink/80">
                  <span className="mr-1.5 font-mono text-[0.58rem] text-accent">
                    {item.step}
                  </span>
                  {item.name}
                </span>
                <span className="shrink-0 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-muted-dark">
                  {item.when}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-accent">
            {roadmap.stamp}
          </p>
        </div>
      </div>

      <div className="hero-float hero-float-c">
        <StrikeReplace
          label={rewrite.label}
          weak={rewrite.weak}
          strong={rewrite.strong}
          caption={rewrite.caption}
        />
        <p className="mt-3 font-mono text-[0.56rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
          {note}
        </p>
      </div>
    </div>
  );
}
