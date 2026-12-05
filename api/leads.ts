import {
  authorizeLeadsRequest,
  deleteLead,
  leadsKeyConfigured,
  listLeads,
  setLeadStatus,
} from '../lib/leads.js';
import type { Lead } from '../lib/leads.js';

interface RequestLike {
  method?: string;
  url?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ResponseLike {
  status: (code: number) => ResponseLike;
  json: (data: unknown) => void;
  setHeader?: (name: string, value: string) => void;
  send?: (data: string) => void;
}

function headerValue(headers: RequestLike['headers'], name: string): string | undefined {
  if (!headers) return undefined;
  const value = headers[name];
  return Array.isArray(value) ? value[0] : value;
}

function providedKey(req: RequestLike): string | null {
  const header = headerValue(req.headers, 'x-leads-key');
  if (header) return header;
  if (!req.url) return null;
  try {
    return new URL(req.url, 'http://leads.internal').searchParams.get('key');
  } catch {
    return null;
  }
}

function queryValue(req: RequestLike, name: string): string | null {
  if (!req.url) return null;
  try {
    return new URL(req.url, 'http://leads.internal').searchParams.get(name);
  } catch {
    return null;
  }
}

function bodyValue(body: unknown, key: string): string {
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    const value = (body as Record<string, unknown>)[key];
    if (typeof value === 'string') return value;
  }
  if (typeof body === 'string') {
    try {
      const value = (JSON.parse(body) as Record<string, unknown>)[key];
      if (typeof value === 'string') return value;
    } catch {
      return '';
    }
  }
  return '';
}

function csvCell(value: string): string {
  const needsQuotes = /[",\n\r]/.test(value);
  const escaped = value.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

function toCsv(leads: Lead[]): string {
  const header = [
    'reference',
    'submitted_at',
    'name',
    'organisation',
    'email',
    'phone',
    'sector',
    'improvement_area',
    'tier_interest',
    'message',
    'status',
    'source',
  ];
  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.submittedAt,
      lead.name,
      lead.organisation,
      lead.email,
      lead.phone,
      lead.sector,
      lead.improvementArea,
      lead.tierInterest,
      lead.message,
      lead.status,
      lead.source,
    ]
      .map(csvCell)
      .join(',')
  );
  return [header.join(','), ...rows].join('\r\n');
}

export default async function handler(req: RequestLike, res: ResponseLike): Promise<void> {
  res.setHeader?.('Cache-Control', 'no-store');

  if (!leadsKeyConfigured()) {
    res.status(503).json({
      ok: false,
      error: 'Lead inbox is not configured. Set the LEADS_TOKEN environment variable.',
    });
    return;
  }

  if (!authorizeLeadsRequest(providedKey(req))) {
    res.status(401).json({ ok: false, error: 'Invalid or missing access key.' });
    return;
  }

  const method = req.method ?? 'GET';

  if (method === 'GET') {
    const leads = await listLeads();
    if (queryValue(req, 'format') === 'csv') {
      res.setHeader?.('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader?.('Content-Disposition', 'attachment; filename="lucid-elegance-leads.csv"');
      res.send?.(toCsv(leads));
      return;
    }
    res.status(200).json({ ok: true, count: leads.length, leads });
    return;
  }

  if (method === 'PATCH' || method === 'PUT') {
    const id = bodyValue(req.body, 'id');
    const submittedAt = bodyValue(req.body, 'submittedAt');
    const status = bodyValue(req.body, 'status');
    if (status !== 'new' && status !== 'read') {
      res.status(400).json({ ok: false, error: 'Status must be "new" or "read".' });
      return;
    }
    const updated = await setLeadStatus(id, submittedAt, status);
    if (!updated) {
      res.status(404).json({ ok: false, error: 'Lead not found.' });
      return;
    }
    res.status(200).json({ ok: true, id, status });
    return;
  }

  if (method === 'DELETE') {
    const id = bodyValue(req.body, 'id') || queryValue(req, 'id') || '';
    const submittedAt = bodyValue(req.body, 'submittedAt') || queryValue(req, 'submittedAt') || '';
    const removed = await deleteLead(id, submittedAt);
    if (!removed) {
      res.status(404).json({ ok: false, error: 'Lead not found.' });
      return;
    }
    res.status(200).json({ ok: true, id });
    return;
  }

  res.status(405).json({ ok: false, error: 'Method not allowed' });
}
