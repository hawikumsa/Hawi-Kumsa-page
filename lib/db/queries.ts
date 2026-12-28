import "server-only";
import { eq, lt } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { consents, inputs, leads, reports } from "@/lib/db/schema";
import type { BusinessInputs, ReportModel } from "@/lib/types";

export interface NewLead {
  kind: "enquiry" | "self_check" | "booking_note";
  name?: string;
  role?: string;
  businessName?: string;
  businessType?: string;
  message?: string;
  email?: string;
  scoreTotal?: number;
  scoreBand?: string;
  scoreJson?: unknown;
  simulationSeed?: string;
  consentVersion?: string;
  marketingConsent?: boolean;
  turnstileOk?: boolean;
  sourceIpHash?: string;
}

export async function insertLead(lead: NewLead): Promise<string | null> {
  const db = getDb();
  if (!db) return null;

  const [row] = await db
    .insert(leads)
    .values({
      ...lead,
      consentAt: new Date(),
    })
    .returning({ id: leads.id });

  if (row && lead.consentVersion) {
    await db.insert(consents).values({
      leadId: row.id,
      textVersion: lead.consentVersion,
      checked: true,
    });
  }

  return row?.id ?? null;
}

export async function insertInputs(
  leadId: string,
  business: BusinessInputs,
): Promise<void> {
  const db = getDb();
  if (!db) return;
  await db.insert(inputs).values({
    leadId,
    businessName: business.name ?? null,
    businessType: business.type,
    rooms: business.rooms ?? null,
    coversPerDay: business.covers_per_day ?? null,
    priceOrSpend: String(business.price_or_spend),
    currency: business.currency,
    occupancyBand: business.occupancy_band ?? null,
    nights: business.nights ? String(business.nights) : null,
    fbSpendPerStay:
      business.fb_spend_per_stay !== undefined
        ? String(business.fb_spend_per_stay)
        : null,
    daysOpenPerYear: business.days_open_per_year ?? null,
    dealsPerYear: business.deals_per_year ?? null,
    eventsPerYear: business.events_per_year ?? null,
  });
}

export async function insertReport(
  leadId: string,
  report: ReportModel,
  pdf: Buffer | null,
  emailStatus: string,
): Promise<string | null> {
  const db = getDb();
  if (!db) return null;
  const [row] = await db
    .insert(reports)
    .values({
      leadId,
      promptVersion: report.prompt_version,
      modelName: process.env.GEMINI_MODEL ?? null,
      narrativeSource: report.narrative_source,
      pdf,
      emailStatus,
      emailSentAt: emailStatus === "sent" ? new Date() : null,
    })
    .returning({ id: reports.id });
  return row?.id ?? null;
}

export async function setReportEmailStatus(
  reportId: string,
  status: string,
): Promise<void> {
  const db = getDb();
  if (!db) return;
  await db
    .update(reports)
    .set({ emailStatus: status, emailSentAt: status === "sent" ? new Date() : null })
    .where(eq(reports.id, reportId));
}

export async function recentLeads(limit = 50) {
  const db = getDb();
  if (!db) return [];
  return db.select().from(leads).limit(limit);
}

export async function deleteOlderThan(cutoff: Date): Promise<void> {
  const db = getDb();
  if (!db) return;
  await db.delete(leads).where(lt(leads.createdAt, cutoff));
}
