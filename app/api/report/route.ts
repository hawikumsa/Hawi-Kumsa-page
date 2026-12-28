import { NextResponse, type NextRequest } from "next/server";
import { insertInputs, insertLead, insertReport } from "@/lib/db/queries";
import { sendLeadAlert, sendReportEmail } from "@/lib/email/send";
import { renderReportPdf } from "@/lib/pdf/render";
import { clientKey, hashIp, rateLimit } from "@/lib/security/rate-limit";
import { oversized, reportRequestSchema } from "@/lib/security/validation";
import type { ReportModel } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const limit = rateLimit(clientKey(request, "report"), 4, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Try again shortly." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (oversized(payload, 250_000)) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  const parsed = reportRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the fields and try again." }, { status: 400 });
  }

  const report = parsed.data.report as unknown as ReportModel;
  if (!report.narrative || !report.score) {
    return NextResponse.json({ error: "The report is incomplete." }, { status: 400 });
  }

  let pdf: Buffer;
  try {
    pdf = await renderReportPdf(report);
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "pdf_error",
        message: error instanceof Error ? error.message : "unknown",
      }),
    );
    return NextResponse.json(
      { error: "The PDF could not be prepared. Your on-screen result is still available." },
      { status: 500 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();

  const leadId = await insertLead({
    kind: "self_check",
    name: parsed.data.name,
    email: parsed.data.email,
    scoreTotal: report.score.total,
    scoreBand: report.score.band,
    scoreJson: report.score,
    simulationSeed: report.simulation?.seed,
    marketingConsent: parsed.data.marketing_consent ?? false,
    turnstileOk: true,
    sourceIpHash: ip ? hashIp(ip) : undefined,
    consentVersion: "report-email.v1",
  });

  const email = await sendReportEmail({
    to: parsed.data.email,
    name: parsed.data.name,
    pdf,
  });

  if (leadId) {
    if (report.business) await insertInputs(leadId, report.business);
    await insertReport(
      leadId,
      report,
      pdf,
      email.sent ? "sent" : email.reason === "not_configured" ? "not_configured" : "failed",
    );
  }

  await sendLeadAlert({
    name: parsed.data.name,
    businessName: report.business_name || "Self-check",
    email: parsed.data.email,
    kind: "self-check",
    businessType: report.sector ?? undefined,
    message: `Score ${report.score.total} of 32. Band: ${report.score.band}. PDF ${email.sent ? "emailed" : "not emailed"}.`,
  });

  if (email.sent) {
    return NextResponse.json(
      { ok: true, emailed: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="lucid-elegance-report.pdf"',
      "Cache-Control": "no-store",
      "X-Email-Status": email.reason ?? "failed",
    },
  });
}
