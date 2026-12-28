import { NextResponse, type NextRequest } from "next/server";
import { sendLeadAlert } from "@/lib/email/send";
import { insertLead } from "@/lib/db/queries";
import { clientKey, hashIp, rateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstile } from "@/lib/security/turnstile";
import {
  enquirySchema,
  oversized,
  quickEnquirySchema,
} from "@/lib/security/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const confirmation =
  "Thank you. Your enquiry has been received in confidence. I will reply by 18:00 East Africa Time on the next working day.";

export async function POST(request: NextRequest) {
  const limit = rateLimit(clientKey(request, "leads"), 5, 60_000);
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

  if (oversized(payload, 12_000)) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  const rawKind =
    payload && typeof payload === "object"
      ? (payload as { kind?: unknown }).kind
      : undefined;

  if (rawKind === "quick") {
    const parsed = quickEnquirySchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Check the fields and try again." },
        { status: 400 },
      );
    }

    const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Bot check failed. Try again." },
        { status: 400 },
      );
    }

    const leadId = await insertLead({
      kind: "enquiry",
      name: parsed.data.name,
      businessName: parsed.data.business_name,
      message: parsed.data.note,
      email: parsed.data.email,
      marketingConsent: parsed.data.marketing_consent ?? false,
      turnstileOk,
      sourceIpHash: ip ? hashIp(ip) : undefined,
      consentVersion: "quick-enquiry.v1",
    });

    await sendLeadAlert({
      name: parsed.data.name,
      businessName: parsed.data.business_name,
      email: parsed.data.email,
      kind: "quick",
      message: parsed.data.note,
    });

    return NextResponse.json(
      { ok: true, id: leadId, message: confirmation },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Check the fields and try again." },
      { status: 400 },
    );
  }

  const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: "Bot check failed. Try again." },
      { status: 400 },
    );
  }

  const leadId = await insertLead({
    kind: "enquiry",
    name: parsed.data.name,
    role: parsed.data.role,
    businessName: parsed.data.business_name,
    businessType: parsed.data.business_type,
    message: parsed.data.message,
    email: parsed.data.email,
    scoreTotal: parsed.data.score_total,
    scoreBand: parsed.data.score_band,
    marketingConsent: parsed.data.marketing_consent ?? false,
    turnstileOk,
    sourceIpHash: ip ? hashIp(ip) : undefined,
    consentVersion: "enquiry.v1",
  });

  await sendLeadAlert({
    name: parsed.data.name,
    businessName: parsed.data.business_name,
    email: parsed.data.email,
    kind: "enquiry",
    message: parsed.data.message,
    businessType: parsed.data.business_type,
  });

  return NextResponse.json(
    {
      ok: true,
      id: leadId,
      message: confirmation,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
