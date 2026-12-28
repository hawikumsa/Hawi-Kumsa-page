"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ScoreDial } from "@/components/ScoreDial";
import { checkCopy } from "@/content/copy/check";
import { pillarOrder } from "@/content/pillars";
import { pillarName } from "@/content/sectors";
import { loadReport } from "@/lib/check/storage";
import type { ReportModel } from "@/lib/types";

type EmailState = "idle" | "sending" | "sent" | "failed";

export function ResultView() {
  const router = useRouter();
  const [report, setReport] = useState<ReportModel | null>(null);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [updates, setUpdates] = useState(false);
  const [state, setState] = useState<EmailState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    // Session storage is only available in the browser, after hydration.
    const stored = loadReport();
    if (!stored) {
      router.replace("/check");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReport(stored);
    setReady(true);
  }, [router]);

  const narrative = report?.narrative;
  const issues = narrative?.burning_issues ?? [];
  const sector = report?.sector ?? report?.business?.type ?? null;

  async function submitEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!report) return;
    if (!consent) {
      setMessage("Please agree to the report email before sending.");
      return;
    }

    setState("sending");
    setMessage(null);

    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          report,
          name,
          email,
          consent: true,
          marketing_consent: updates,
        }),
      });

      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/pdf")) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "lucid-elegance-report.pdf";
        anchor.click();
        URL.revokeObjectURL(url);
        setState("failed");
        setMessage(checkCopy.result.emailFailed);
        return;
      }

      if (!response.ok) {
        setState("failed");
        setMessage("The report could not be sent just now. Try again in a moment.");
        return;
      }

      setState("sent");
      setMessage(checkCopy.result.sent);
    } catch {
      setState("failed");
      setMessage("The report could not be sent just now. Try again in a moment.");
    }
  }

  async function downloadPdf() {
    if (!report) return;
    try {
      const response = await fetch("/api/report/pdf", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ report }),
      });
      if (!response.ok) {
        setMessage("The PDF could not be prepared. Your on-screen result is still available.");
        return;
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "lucid-elegance-report.pdf";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch {
      setMessage("The PDF could not be prepared. Your on-screen result is still available.");
    }
  }

  if (!ready || !report) {
    return (
      <div className="shell flex min-h-[60vh] flex-col justify-center py-20">
        <p className="eyebrow">{checkCopy.result.eyebrow}</p>
        <p className="mt-4 text-sm text-muted">Loading your result.</p>
      </div>
    );
  }

  return (
    <div className="shell py-12 lg:py-16">
      <p className="eyebrow">{checkCopy.result.eyebrow}</p>
      <h1 className="heading mt-4 max-w-3xl">{checkCopy.result.heading}</h1>
      <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
        {report.business_name} ·{" "}
        {new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(new Date(report.generated_at))}
      </p>

      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="paper p-7 lg:col-span-4">
          <ScoreDial total={report.score.total} bandLabel={checkCopy.bands[report.score.band].label} />
          <p className="mt-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-dark">
            {checkCopy.bands[report.score.band].label}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            {checkCopy.bands[report.score.band].explanation}
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="card p-6">
            <p className="eyebrow">{checkCopy.result.pillarsHeading}</p>
            <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {pillarOrder.map((pillar) => (
                <div key={pillar} className="border-b border-line-soft pb-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-serif text-lg">{pillarName(pillar, sector)}</span>
                    <span className="font-mono text-xs tabular-nums text-accent">
                      {report.score.pillars[pillar]}/4
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {narrative?.pillar_sentences[pillar] ?? ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <p className="eyebrow">{checkCopy.result.issuesHeading}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {issues.map((issue, index) => (
            <article key={issue.pillar} className="card p-5">
              <p className="index-number">0{index + 1}</p>
              <h2 className="mt-2 font-serif text-2xl">{pillarName(issue.pillar, sector)}</h2>
              <p className="mt-1 font-mono text-xs text-accent">
                {report.score.pillars[issue.pillar]} / 4
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{issue.what}</p>
              <p className="mt-3 border-t border-line-soft pt-3 text-xs leading-relaxed text-muted">
                {issue.why_guests_care}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-accent">
                  Action this month ·{" "}
                </span>
                {issue.action_this_month}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">{checkCopy.result.nextStepsHeading}</p>
          <ol className="mt-5 space-y-4">
            {checkCopy.result.nextSteps.map((step, index) => (
              <li key={step.title} className="border-t border-line-soft pt-4">
                <div className="flex gap-4">
                  <span className="font-mono text-[0.62rem] text-accent">0{index + 1}</span>
                  <div>
                    <Link href={step.href} className="font-serif text-xl underline-offset-4 hover:underline">
                      {step.title}
                    </Link>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5">
          <form onSubmit={submitEmail} className="paper p-6">
            <h2 className="font-serif text-2xl">{checkCopy.result.emailHeading}</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-dark">
              {checkCopy.result.emailBody}
            </p>

            <div className="mt-5 space-y-4">
              <div className="field">
                <label className="label" htmlFor="result-name">
                  {checkCopy.result.nameLabel}
                </label>
                <input
                  id="result-name"
                  className="input"
                  value={name}
                  maxLength={120}
                  required
                  autoComplete="name"
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="result-email">
                  {checkCopy.result.emailLabel}
                </label>
                <input
                  id="result-email"
                  className="input"
                  type="email"
                  value={email}
                  maxLength={254}
                  required
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <label className="flex gap-3 text-xs leading-relaxed text-ink/80">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-[#121212]"
                  checked={consent}
                  required
                  onChange={(event) => setConsent(event.target.checked)}
                />
                <span>
                  {checkCopy.result.consent}{" "}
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
                <span>{checkCopy.result.updates}</span>
              </label>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="btn btn-dark" disabled={state === "sending"}>
                {state === "sending" ? checkCopy.result.sending : checkCopy.result.send}
              </button>
              <button type="button" className="btn btn-paper-ghost" onClick={downloadPdf}>
                {checkCopy.result.download}
              </button>
            </div>

            {message ? (
              <p role="status" className="mt-4 border-l-2 border-ink pl-3 text-xs leading-relaxed text-ink/80">
                {message}
              </p>
            ) : null}

            <p className="mt-5 border-t border-ink/15 pt-4 text-xs leading-relaxed text-muted-dark">
              {report.narrative_source === "ai"
                ? checkCopy.result.aiDisclosure
                : checkCopy.result.fallbackNote}
            </p>
          </form>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/check/impact" className="btn btn-ghost">
          Back to the impact
        </Link>
        <Link href="/enquire?from=check" className="btn btn-brass">
          Request a full assessment
        </Link>
      </div>

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">
        {checkCopy.modelDisclaimer}
      </p>
    </div>
  );
}
