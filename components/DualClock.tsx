"use client";

import { useEffect, useState } from "react";

function formatTime(timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).format(new Date());
}

function formatZone(timeZone: string): string {
  return (
    new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "short" })
      .formatToParts(new Date())
      .find((part) => part.type === "timeZoneName")?.value ?? ""
  );
}

export function DualClock({
  variant = "header",
}: {
  variant?: "header" | "footer";
}) {
  const [london, setLondon] = useState<string | null>(null);
  const [addis, setAddis] = useState<string | null>(null);
  const [zone, setZone] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setLondon(formatTime("Europe/London"));
      setAddis(formatTime("Africa/Addis_Ababa"));
      setZone(formatZone("Europe/London"));
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const labelClass =
    variant === "header"
      ? "text-[0.5rem] tracking-[0.2em] text-brass"
      : "text-[0.55rem] tracking-[0.18em] text-brass";
  const valueClass =
    variant === "header"
      ? "text-[0.72rem] tracking-[0.08em] text-paper"
      : "text-[0.72rem] tracking-[0.08em] text-paper";

  return (
    <div
      className="flex items-center gap-3"
      aria-label="Current time in London and Addis Ababa"
    >
      <div>
        <div className={`font-mono uppercase ${labelClass}`}>
          LDN {zone || "GMT"}
        </div>
        <div className={`font-mono tabular-nums ${valueClass}`}>
          {london ?? "--:--"}
        </div>
      </div>
      <span className="h-6 w-px bg-brass/30" aria-hidden="true" />
      <div>
        <div className={`font-mono uppercase ${labelClass}`}>ADD EAT</div>
        <div className={`font-mono tabular-nums ${valueClass}`}>
          {addis ?? "--:--"}
        </div>
      </div>
    </div>
  );
}
