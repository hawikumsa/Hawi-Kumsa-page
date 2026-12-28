"use client";

import { useSyncExternalStore } from "react";
import { enquireCopy } from "@/content/copy/enquire";

function withEmbed(url: string): string {
  const parsed = new URL(url);
  parsed.searchParams.set("embed", "true");
  parsed.searchParams.set("theme", "light");
  parsed.searchParams.set("layout", "month_view");
  return parsed.toString();
}

function subscribe(): () => void {
  return () => {};
}

function timeZoneSnapshot(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return null;
  }
}

function timeZoneServerSnapshot(): string | null {
  return null;
}

export function CalEmbed({ eventUrl }: { eventUrl: string | undefined }) {
  const timeZone = useSyncExternalStore(
    subscribe,
    timeZoneSnapshot,
    timeZoneServerSnapshot,
  );

  return (
    <div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{enquireCopy.bookingBody}</p>
      <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-accent">
        {enquireCopy.timeZoneLabel}: {timeZone ?? "detecting"}
      </p>

      {eventUrl ? (
        <div className="mt-5 overflow-hidden border border-line-soft bg-paper-deep">
          <iframe
            src={withEmbed(eventUrl)}
            title="Book a private 15-minute briefing"
            className="h-[42rem] w-full"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <div className="card-brass mt-5 p-5">
          <p className="font-serif text-xl">The calendar is not connected in this build.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{enquireCopy.bookingPending}</p>
        </div>
      )}
    </div>
  );
}
