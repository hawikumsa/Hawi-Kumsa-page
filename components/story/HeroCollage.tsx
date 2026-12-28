import { storyArtifacts } from "@/content/copy/story";
import { StrikeReplace } from "@/components/StrikeReplace";
import { hero } from "@/content/copy/home";

export function HeroCollage() {
  const message = storyArtifacts.message;

  return (
    <div className="hero-collage">
      <div className="hero-float hero-float-a">
        <div className="hero-phone">
          <div className="hero-phone-head">
            <span className="hero-phone-dot" aria-hidden="true" />
            <p>WhatsApp · 21:40</p>
            <span>Benchmark</span>
          </div>
          <div className="msg msg-in">
            <p>{message.incoming}</p>
            <span>21:37</span>
          </div>
          <div className="msg msg-out">
            <p>{message.outgoing}</p>
            <span>21:48</span>
          </div>
          <p className="hero-phone-stamp">{message.stamp}</p>
        </div>
      </div>

      <div className="hero-float hero-float-b">
        <div className="hero-menu">
          <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-muted-dark">
            Dinner menu
          </p>
          <div className="mt-2 flex items-baseline justify-between gap-3 border-y border-ink/15 py-3">
            <p className="font-serif text-xl">Grilled tilapia</p>
            <p className="shrink-0 font-mono text-sm">ETB 1,450</p>
          </div>
          <p className="mt-2 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-danger-on-paper">
            Contains fish
          </p>
        </div>
      </div>

      <div className="hero-float hero-float-c">
        <StrikeReplace
          label={hero.example.label}
          weak={hero.example.weak}
          strong={hero.example.strong}
          caption={hero.example.caption}
        />
      </div>
    </div>
  );
}
