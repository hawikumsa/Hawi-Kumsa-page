"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { enquireCopy } from "@/content/copy/enquire";
import { scopeBands, scopeExtras } from "@/content/pricing";
import { loadReport } from "@/lib/check/storage";
import { Turnstile } from "@/components/enquire/Turnstile";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

interface AttachedScore {
  total: number;
  band: string;
}

interface AttachedScope {
  band: string;
  extras: string[];
}

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [updates, setUpdates] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [attached, setAttached] = useState<AttachedScore | null>(null);
  const [attachedScope, setAttachedScope] = useState<AttachedScope | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Session storage is only available after hydration, so the draft cannot be
    // read during the server render. The effect restores it once, on mount.
    const report = loadReport();
    if (report) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAttached({ total: report.score.total, band: report.score.band });
    }

    // The scope builder links here with the chosen band in the query string.
    const search = new URLSearchParams(window.location.search);
    const band = scopeBands.find((item) => item.id === search.get("band"));
    if (search.get("from") === "scope" && band) {
      const add = (search.get("add") ?? "").split(",");
      setAttachedScope({
        band: `${band.name} (${band.subtitle.toLowerCase()})`,
        extras: scopeExtras
          .filter((extra) => add.includes(extra.id))
          .map((extra) => extra.label.toLowerCase()),
      });
    }
  }, []);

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
          name,
          role: role || undefined,
          business_name: businessName,
          business_type: businessType,
          message,
          email,
          consent: true,
          marketing_consent: updates,
          score_total: attached?.total,
          score_band: attached?.band,
          turnstileToken: token ?? undefined,
          source: search.get("from") ?? "enquire",
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? enquireCopy.error);
      }

      setState("sent");
    } catch (caught) {
      setState("error");
      setError(caught instanceof Error ? caught.message : enquireCopy.error);
    }
  }

  if (state === "sent") {
    return (
      <div className="paper p-7" role="status">
        <p className="eyebrow-dark">Enquiry received</p>
        <p className="mt-4 font-serif text-2xl leading-snug">{enquireCopy.confirmation}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-dark">
            Back to the home page
          </Link>
          <Link href="/method" className="btn btn-paper-ghost">
            Read the method
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="paper p-6 sm:p-8">
      {attached || attachedScope ? (
        <div className="space-y-2">
          {attached ? (
            <div className="border-l-2 border-accent bg-ink/[0.04] px-3 py-2">
              <p className="text-xs leading-relaxed text-ink/80">
                {enquireCopy.scoreAttached} Score {attached.total} of 32, band{" "}
                {attached.band.replaceAll("_", " ")}.
              </p>
            </div>
          ) : null}
          {attachedScope ? (
            <div className="border-l-2 border-accent bg-ink/[0.04] px-3 py-2">
              <p className="text-xs leading-relaxed text-ink/80">
                {enquireCopy.scopeAttached} {attachedScope.band}
                {attachedScope.extras.length > 0
                  ? `, plus ${attachedScope.extras.join(", ")}`
                  : ""}
                .
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label className="label" htmlFor="enquiry-name">
            {enquireCopy.nameLabel}
          </label>
          <input
            id="enquiry-name"
            className="input"
            value={name}
            required
            maxLength={120}
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="enquiry-role">
            {enquireCopy.roleLabel}
          </label>
          <input
            id="enquiry-role"
            className="input"
            value={role}
            maxLength={120}
            autoComplete="organization-title"
            onChange={(event) => setRole(event.target.value)}
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="enquiry-business">
            {enquireCopy.businessLabel}
          </label>
          <input
            id="enquiry-business"
            className="input"
            value={businessName}
            required
            maxLength={120}
            autoComplete="organization"
            onChange={(event) => setBusinessName(event.target.value)}
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="enquiry-type">
            {enquireCopy.businessTypeLabel}
          </label>
          <input
            id="enquiry-type"
            className="input"
            value={businessType}
            required
            maxLength={80}
            placeholder={enquireCopy.businessTypePlaceholder}
            onChange={(event) => setBusinessType(event.target.value)}
          />
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="enquiry-message">
            {enquireCopy.messageLabel}
          </label>
          <textarea
            id="enquiry-message"
            className="input min-h-[9rem] resize-y"
            value={message}
            required
            maxLength={3000}
            onChange={(event) => setMessage(event.target.value)}
          />
          <p className="text-xs text-muted-dark">{enquireCopy.messageHint}</p>
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="enquiry-email">
            {enquireCopy.emailLabel}
          </label>
          <input
            id="enquiry-email"
            className="input"
            type="email"
            value={email}
            required
            maxLength={254}
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <label className="flex gap-3 text-xs leading-relaxed text-ink/80">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-[#121212]"
            checked={consent}
            required
            onChange={(event) => setConsent(event.target.checked)}
          />
          <span>
            {enquireCopy.consent}{" "}
            <Link href="/privacy" className="underline">
              Privacy notice
            </Link>
            .
          </span>
        </label>
        <label className="flex gap-3 text-xs leading-relaxed text-ink/80">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-[#121212]"
            checked={updates}
            onChange={(event) => setUpdates(event.target.checked)}
          />
          <span>{enquireCopy.updates}</span>
        </label>
      </div>

      <div className="mt-5">
        <Turnstile siteKey={TURNSTILE_SITE_KEY} onToken={setToken} />
      </div>

      {error ? (
        <p role="alert" className="mt-4 border-l-2 border-danger pl-3 text-sm text-danger-on-paper">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-dark" disabled={state === "sending"}>
          {state === "sending" ? enquireCopy.sending : enquireCopy.submit}
        </button>
        <p className="text-xs leading-relaxed text-muted-dark">{enquireCopy.privacyNote}</p>
      </div>
    </form>
  );
}
