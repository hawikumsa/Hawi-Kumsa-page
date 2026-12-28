"use client";

import Link from "next/link";
import { useState } from "react";
import { storyClosing } from "@/content/copy/story";
import { Turnstile } from "@/components/enquire/Turnstile";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function QuickLead() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!consent) {
      setError("Please agree to the contact line before sending.");
      return;
    }

    setState("sending");

    try {
      const search = new URLSearchParams(window.location.search);
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "quick",
          name,
          business_name: business,
          email,
          note: note || undefined,
          consent: true,
          turnstileToken: token ?? undefined,
          source: search.get("from") ?? "home",
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "The enquiry could not be sent.");
      }

      setState("sent");
    } catch (caught) {
      setState("error");
      setError(
        caught instanceof Error
          ? caught.message
          : "The enquiry could not be sent.",
      );
    }
  }

  if (state === "sent") {
    return (
      <div className="lead-receipt" role="status">
        <p className="eyebrow-dark">Received</p>
        <p className="mt-4 font-serif text-3xl leading-snug">
          Thank you. I will reply by 18:00 East Africa Time on the next working
          day.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink/70">
          Your note has been read by a person, not a queue. If you would like to
          add detail, the full enquiry form is open.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/enquire" className="btn btn-dark">
            Open the full form
          </Link>
          <Link href="/method" className="btn btn-paper-ghost">
            Read the method
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="lead-form">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label className="label" htmlFor="quick-name">
            Name
          </label>
          <input
            id="quick-name"
            className="input"
            value={name}
            required
            maxLength={120}
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="quick-business">
            Business
          </label>
          <input
            id="quick-business"
            className="input"
            value={business}
            required
            maxLength={120}
            autoComplete="organization"
            onChange={(event) => setBusiness(event.target.value)}
          />
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="quick-email">
            Email address
          </label>
          <input
            id="quick-email"
            className="input"
            type="email"
            value={email}
            required
            maxLength={254}
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="quick-note">
            What should I look at first? (optional)
          </label>
          <textarea
            id="quick-note"
            className="input min-h-[6rem] resize-y"
            value={note}
            maxLength={500}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>
      </div>

      <label className="mt-5 flex gap-3 text-xs leading-relaxed text-ink/80">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-[#121212]"
          checked={consent}
          required
          onChange={(event) => setConsent(event.target.checked)}
        />
        <span>
          I agree that Lucid Elegance may contact me about this enquiry.{" "}
          <Link href="/privacy" className="underline">
            Privacy notice
          </Link>
          .
        </span>
      </label>

      <div className="mt-4">
        <Turnstile siteKey={TURNSTILE_SITE_KEY} onToken={setToken} />
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 border-l-2 border-danger pl-3 text-sm text-danger-on-paper"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="btn btn-dark"
          disabled={state === "sending"}
        >
          {state === "sending" ? "Sending" : "Send the enquiry"}
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-muted-dark">
          {storyClosing.privacy}
        </p>
      </div>
    </form>
  );
}
