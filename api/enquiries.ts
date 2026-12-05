import { notifyLead, saveLead, validateEnquiry } from '../lib/leads.js';
import type { Lead } from '../lib/leads.js';

interface VercelRequestLike {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (data: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

function parseBody(body: unknown): Record<string, unknown> {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (body && typeof body === 'object') return body as Record<string, unknown>;
  return {};
}

function headerValue(
  headers: VercelRequestLike['headers'],
  name: string
): string | undefined {
  if (!headers) return undefined;
  const value = headers[name];
  return Array.isArray(value) ? value[0] : value;
}

export default async function handler(
  req: VercelRequestLike,
  res: VercelResponseLike
): Promise<void> {
  res.setHeader?.('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const body = parseBody(req.body);

  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  if (honeypot.length > 0) {
    res.status(200).json({
      ok: true,
      referenceId: 'LE-CONFIRMED',
      receivedAt: new Date().toISOString(),
    });
    return;
  }

  const source: Lead['source'] = headerValue(req.headers, 'x-lead-source') === 'test' ? 'test' : 'web';
  const outcome = validateEnquiry(body, source);
  if (!outcome.ok) {
    res.status(400).json({ ok: false, error: outcome.error, fieldErrors: outcome.fieldErrors });
    return;
  }

  const lead = outcome.lead;

  let stored = true;
  try {
    await saveLead(lead);
  } catch {
    stored = false;
  }

  // Alerting still runs when storage fails, so a lead can survive a Blob outage.
  const alert = await notifyLead(lead);

  if (!stored && alert !== 'sent') {
    res.status(503).json({
      ok: false,
      error: 'We could not record your enquiry. Please try again, or reach us by email or WhatsApp.',
    });
    return;
  }

  res.status(201).json({
    ok: true,
    referenceId: lead.id,
    receivedAt: lead.submittedAt,
  });
}
