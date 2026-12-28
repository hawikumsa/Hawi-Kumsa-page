import { NextResponse, type NextRequest } from "next/server";
import { renderReportPdf } from "@/lib/pdf/render";
import { clientKey, rateLimit } from "@/lib/security/rate-limit";
import { oversized } from "@/lib/security/validation";
import type { ReportModel } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const limit = rateLimit(clientKey(request, "report-pdf"), 6, 60_000);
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

  const report = (payload as { report?: ReportModel })?.report;
  if (!report || !report.narrative || !report.score) {
    return NextResponse.json({ error: "The report is incomplete." }, { status: 400 });
  }

  try {
    const pdf = await renderReportPdf(report);
    return new NextResponse(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="lucid-elegance-report.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "pdf_download_error",
        message: error instanceof Error ? error.message : "unknown",
      }),
    );
    return NextResponse.json(
      { error: "The PDF could not be prepared. Your on-screen result is still available." },
      { status: 500 },
    );
  }
}
