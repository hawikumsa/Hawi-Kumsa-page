import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { recentLeads } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Addis_Ababa",
});

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const expected = process.env.LEAD_VIEWER_TOKEN;
  if (!expected) {
    return (
      <div className="shell py-20">
        <p className="eyebrow">Leads</p>
        <h1 className="display-sm mt-4">The viewer is not configured.</h1>
        <p className="lede mt-6 max-w-xl">
          Set LEAD_VIEWER_TOKEN in the environment, then open this page with
          ?token= and the same value.
        </p>
      </div>
    );
  }

  const params = await searchParams;
  const supplied = Array.isArray(params.token) ? params.token[0] : params.token;
  if (supplied !== expected) notFound();

  const leads = await recentLeads(100);

  return (
    <div className="shell py-12 lg:py-16">
      <p className="eyebrow">Leads</p>
      <h1 className="display-sm mt-4">Enquiries and self-checks.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        The latest {leads.length === 100 ? "100" : leads.length} records, newest
        first. Times are Addis Ababa. Records older than the retention window are
        deleted by the nightly job.
      </p>

      {leads.length === 0 ? (
        <div className="card mt-8 max-w-2xl p-6">
          <p className="font-serif text-2xl">Nothing yet.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Enquiries and self-check reports will appear here as they arrive.
          </p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {leads.map((lead) => (
            <li key={lead.id} className="card p-5">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-accent">
                  {lead.kind}
                </span>
                <span className="font-mono text-[0.6rem] text-muted">
                  {dateFormat.format(lead.createdAt)}
                </span>
                {lead.scoreTotal !== null ? (
                  <span className="font-mono text-[0.6rem] text-muted">
                    score {lead.scoreTotal}/32 · {lead.scoreBand}
                  </span>
                ) : null}
                {lead.marketingConsent ? (
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                    marketing opted in
                  </span>
                ) : null}
              </div>
              <p className="mt-2 font-serif text-xl">
                {lead.name ?? "No name"}
                {lead.businessName ? ` · ${lead.businessName}` : ""}
              </p>
              {lead.businessType ? (
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                  {lead.businessType}
                </p>
              ) : null}
              {lead.email ? (
                <p className="mt-1 text-sm text-ink/75">
                  <a className="link-underline" href={`mailto:${lead.email}`}>
                    {lead.email}
                  </a>
                </p>
              ) : null}
              {lead.message ? (
                <p className="mt-3 whitespace-pre-wrap border-t border-line-soft pt-3 text-sm leading-relaxed text-ink/80">
                  {lead.message}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
