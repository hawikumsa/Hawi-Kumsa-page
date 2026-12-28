import { NextResponse, type NextRequest } from "next/server";
import { buildReportModel } from "@/lib/report/build";
import { clientKey, rateLimit } from "@/lib/security/rate-limit";
import { oversized, selfCheckSchema } from "@/lib/security/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const limit = rateLimit(clientKey(request, "narrative"), 10, 60_000);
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

  if (oversized(payload)) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  const parsed = selfCheckSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid answers." }, { status: 400 });
  }

  const requestId = crypto.randomUUID();
  const started = Date.now();

  try {
    const report = await buildReportModel(
      parsed.data.answers,
      parsed.data.business,
      parsed.data.sector ?? parsed.data.business?.type ?? null,
    );

    console.info(
      JSON.stringify({
        event: "narrative",
        requestId,
        promptVersion: report.prompt_version,
        source: report.narrative_source,
        durationMs: Date.now() - started,
      }),
    );

    return NextResponse.json(
      {
        report,
        meta: {
          request_id: requestId,
          source: report.narrative_source,
          duration_ms: Date.now() - started,
        },
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "narrative_error",
        requestId,
        message: error instanceof Error ? error.message : "unknown",
      }),
    );
    return NextResponse.json(
      { error: "The report could not be prepared." },
      { status: 500 },
    );
  }
}
