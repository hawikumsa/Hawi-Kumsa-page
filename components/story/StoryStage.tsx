"use client";

import { useEffect, useState } from "react";
import { StoryArtifact } from "@/components/story/StoryArtifact";
import { storyChapters } from "@/content/copy/story";

export function StoryStage() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-story-chapter]"),
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.getAttribute("data-story-chapter"));
          if (Number.isInteger(index)) setActive(index);
        }
      },
      { rootMargin: "-42% 0px -46% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const chapter = storyChapters[active] ?? storyChapters[0];

  return (
    <div className="story-stage" aria-hidden="true">
      <div className="story-stage-meta">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-accent">
          Chapter {chapter.number}
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
          {chapter.time}
        </span>
      </div>

      <div className="story-stage-card" key={chapter.id}>
        <StoryArtifact kind={chapter.artifact} />
      </div>

      <div className="story-stage-track">
        {storyChapters.map((item, index) => (
          <span
            key={item.id}
            className="story-stage-pip"
            data-active={index === active}
          />
        ))}
      </div>
    </div>
  );
}
