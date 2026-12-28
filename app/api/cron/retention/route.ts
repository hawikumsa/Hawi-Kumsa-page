import { NextResponse, type NextRequest } from "next/server";
import { deleteOlderThan } from "@/lib/db/queries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }

  const authorization = request.headers.get("authorization");
  if (authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const days = Number(process.env.RETENTION_DAYS ?? "365");
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  await deleteOlderThan(cutoff);

  return NextResponse.json({
    ok: true,
    cutoff: cutoff.toISOString(),
    retention_days: days,
  });
}
