import { storyArtifacts, type StoryArtifactKind } from "@/content/copy/story";

const art = storyArtifacts;

function Shell({
  label,
  children,
  mark,
}: {
  label: string;
  children: React.ReactNode;
  mark: string;
}) {
  return (
    <div className="artifact">
      <div className="flex items-center justify-between gap-4 border-b border-ink/15 pb-3">
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-dark">
          {label}
        </p>
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-accent">
          {mark}
        </span>
      </div>
      <div className="artifact-body">{children}</div>
      <div className="artifact-corner" aria-hidden="true" />
    </div>
  );
}

export function StoryArtifact({ kind }: { kind: StoryArtifactKind }) {
  if (kind === "message") {
    const data = art.message;
    return (
      <Shell label={data.label} mark="Thread">
        <div className="space-y-3">
          <div className="msg msg-in">
            <p>{data.incoming}</p>
            <span>21:37</span>
          </div>
          <div className="msg msg-out">
            <p>{data.outgoing}</p>
            <span>21:48</span>
          </div>
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-accent">
            {data.stamp}
          </p>
        </div>
        <p className="artifact-caption">{data.caption}</p>
      </Shell>
    );
  }

  if (kind === "arrival") {
    const data = art.arrival;
    return (
      <Shell label={data.label} mark="06:15">
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-muted-dark">
          {data.role}
        </p>
        <p className="mt-3 font-serif text-5xl uppercase leading-none tracking-[0.02em]">
          {data.name}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-ink/15 pt-4">
          <div>
            <p className="art-k">Flight</p>
            <p className="art-v">{data.flight}</p>
          </div>
          <div>
            <p className="art-k">Arrival</p>
            <p className="art-v">{data.time}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-ink/15 pt-4">
          <span className="h-2 w-2 bg-accent" aria-hidden="true" />
          <p className="text-xs text-ink/70">{data.driver}</p>
        </div>
        <p className="artifact-caption">{data.caption}</p>
      </Shell>
    );
  }

  if (kind === "key") {
    const data = art.key;
    return (
      <Shell label={data.label} mark="Room">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-muted-dark">
              {data.role}
            </p>
            <p className="mt-1 font-serif text-[6.5rem] leading-none tracking-[-0.03em]">
              {data.room}
            </p>
          </div>
          <div className="pb-2 text-right">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">
              Status
            </p>
            <p className="mt-1 font-serif text-2xl text-accent">{data.ready}</p>
          </div>
        </div>
        <div className="mt-6 border-t border-ink/15 pt-4">
          <p className="art-k">Handover</p>
          <p className="mt-1 text-sm leading-relaxed text-ink/80">{data.promise}</p>
        </div>
        <p className="artifact-caption">{data.caption}</p>
      </Shell>
    );
  }

  if (kind === "menu") {
    const data = art.menu;
    return (
      <Shell label={data.label} mark="Dinner">
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-muted-dark">
          {data.role}
        </p>
        <div className="mt-3 border-y border-ink/15 py-5">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-serif text-3xl">{data.dish}</p>
            <p className="shrink-0 font-mono text-lg">{data.price}</p>
          </div>
          <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-danger-on-paper">
            {data.allergen}
          </p>
        </div>
        <p className="mt-5 font-serif text-xl italic text-ink/70">{data.note}</p>
        <p className="artifact-caption">{data.caption}</p>
      </Shell>
    );
  }

  if (kind === "bill") {
    const data = art.bill;
    return (
      <Shell label={data.label} mark="Settled">
        <div className="space-y-3">
          {data.lines.map((line) => (
            <div
              key={line.label}
              className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2 text-sm"
            >
              <span className="text-ink/75">{line.label}</span>
              <span className="font-mono tabular-nums text-ink">{line.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <span className="font-serif text-2xl">Total</span>
          <span className="font-mono text-2xl">{data.total}</span>
        </div>
        <div className="mt-5 flex items-start gap-2 border-t border-ink/15 pt-4">
          <span className="mt-1.5 h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-ink/75">{data.transfer}</p>
        </div>
        <p className="artifact-caption">{data.caption}</p>
      </Shell>
    );
  }

  const data = art.review;
  return (
    <Shell label={data.label} mark="Reply">
      <p role="img" aria-label={data.stars} className="text-lg tracking-[0.2em] text-accent">
        <span aria-hidden="true">★★★★☆</span>
      </p>
      <blockquote className="mt-4 font-serif text-2xl leading-snug">
        “{data.quote}”
      </blockquote>
      <div className="mt-5 border-l-2 border-accent bg-ink/[0.04] px-4 py-3">
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
          Reply · same day
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{data.reply}</p>
        <p className="mt-3 font-serif text-lg italic">{data.signed}</p>
      </div>
      <p className="artifact-caption">{data.caption}</p>
    </Shell>
  );
}
