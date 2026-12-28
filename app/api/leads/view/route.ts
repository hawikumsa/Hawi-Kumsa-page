import { NextResponse, type NextRequest } from "next/server";
import { recentLeads } from "@/lib/db/queries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const expected = process.env.LEAD_VIEWER_TOKEN;
  if (!expected) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }

  const header = request.headers.get("authorization");
  const bearer = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const query = request.nextUrl.searchParams.get("token");
  const token = bearer ?? query;

  if (token !== expected) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const leads = await recentLeads(100);
  return NextResponse.json(
    { ok: true, leads },
    { headers: { "Cache-Control": "no-store" } },
  );
}
