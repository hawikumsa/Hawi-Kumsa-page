import { randomBytes, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { del, get, list, put } from '@vercel/blob';

export interface Lead {
  id: string;
  name: string;
  organisation: string;
  email: string;
  phone: string;
  sector: string;
  improvementArea: string;
  message: string;
  tierInterest: string;
  submittedAt: string;
  status: 'new' | 'read';
  source: 'web' | 'test';
}

export type ValidationOutcome =
  | { ok: true; lead: Lead }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

export type AlertResult = 'sent' | 'skipped' | 'failed';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PREFIX = 'enquiries/';
const MAX_LISTED = 500;
const LIMITS: Record<string, number> = {
  name: 120,
  organisation: 160,
  email: 200,
  phone: 40,
  sector: 80,
  improvementArea: 120,
  tierInterest: 120,
  message: 4000,
};

function readText(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === 'string' ? value.trim() : '';
}

export function validateEnquiry(
  body: Record<string, unknown>,
  source: Lead['source']
): ValidationOutcome {
  const fieldErrors: Record<string, string> = {};

  const name = readText(body, 'name');
  const organisation = readText(body, 'organisation');
  const email = readText(body, 'email');
  const phone = readText(body, 'phone');
  const sector = readText(body, 'sector');
  const improvementArea = readText(body, 'improvementArea');
  const message = readText(body, 'message');
  const tierInterest = readText(body, 'tierInterest');

  if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
  if (organisation.length < 2) {
    fieldErrors.organisation = 'Please enter your business or organisation name.';
  }
  if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please provide a valid email address.';
  if (phone.replace(/[^\d+]/g, '').length < 7) {
    fieldErrors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!sector) fieldErrors.sector = 'Please select your business sector.';
  if (!improvementArea) {
    fieldErrors.improvementArea = 'Please select what you would like to improve.';
  }
  for (const key of Object.keys(LIMITS)) {
    const value = readText(body, key);
    if (value.length > LIMITS[key]) {
      fieldErrors[key] = `Please keep this under ${LIMITS[key]} characters.`;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: 'Please review the highlighted fields before submitting.',
      fieldErrors,
    };
  }

  return {
    ok: true,
    lead: {
      id: `LE-${randomBytes(4).toString('hex').toUpperCase()}`,
      name,
      organisation,
      email,
      phone,
      sector,
      improvementArea,
      message,
      tierInterest,
      submittedAt: new Date().toISOString(),
      status: 'new',
      source,
    },
  };
}

export function isLeadId(id: string): boolean {
  return /^LE-[0-9A-F]{8}$/.test(id);
}

function blobKey(lead: Lead): string {
  return `${PREFIX}${lead.submittedAt.slice(0, 10)}/${lead.id}.json`;
}

function usesBlobStore(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

const LOCAL_DIR = path.join(process.cwd(), '.data', 'enquiries');

async function readStreamJson(stream: ReadableStream<Uint8Array>): Promise<unknown> {
  return new Response(stream).json();
}

function toLead(raw: unknown, idHint: string): Lead | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Record<string, unknown>;
  const name = typeof value.name === 'string' ? value.name : '';
  const submittedAt = typeof value.submittedAt === 'string' ? value.submittedAt : '';
  if (!name || !submittedAt) return null;

  const text = (key: string): string => (typeof value[key] === 'string' ? (value[key] as string) : '');

  return {
    id: text('id') || idHint,
    name,
    organisation: text('organisation'),
    email: text('email'),
    phone: text('phone'),
    sector: text('sector'),
    improvementArea: text('improvementArea'),
    message: text('message'),
    tierInterest: text('tierInterest'),
    submittedAt,
    status: value.status === 'read' ? 'read' : 'new',
    source: value.source === 'test' ? 'test' : 'web',
  };
}

export async function saveLead(lead: Lead): Promise<void> {
  if (!usesBlobStore()) {
    fs.mkdirSync(LOCAL_DIR, { recursive: true });
    fs.writeFileSync(path.join(LOCAL_DIR, `${lead.id}.json`), JSON.stringify(lead, null, 2), 'utf-8');
    return;
  }
  await put(blobKey(lead), JSON.stringify(lead), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

async function readBlob(pathname: string): Promise<Lead | null> {
  const result = await get(pathname, { access: 'private', useCache: false });
  if (!result || result.statusCode !== 200) return null;
  return toLead(await readStreamJson(result.stream), path.basename(pathname, '.json'));
}

export async function listLeads(): Promise<Lead[]> {
  const pathnames: string[] = [];

  if (!usesBlobStore()) {
    if (!fs.existsSync(LOCAL_DIR)) return [];
    for (const file of fs.readdirSync(LOCAL_DIR)) {
      if (file.endsWith('.json')) pathnames.push(file);
    }
    const leads = pathnames.map((file) => {
      try {
        return toLead(JSON.parse(fs.readFileSync(path.join(LOCAL_DIR, file), 'utf-8')), file);
      } catch {
        // One malformed record should not blank the whole inbox.
        return null;
      }
    });
    return leads
      .filter((lead): lead is Lead => lead !== null)
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }

  let cursor: string | undefined;
  do {
    const page = await list({ prefix: PREFIX, limit: 1000, cursor });
    for (const blob of page.blobs) pathnames.push(blob.pathname);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor && pathnames.length < MAX_LISTED);

  const leads = await Promise.all(
    pathnames.slice(0, MAX_LISTED).map((pathname) => readBlob(pathname))
  );

  return leads
    .filter((lead): lead is Lead => lead !== null)
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
}

export async function deleteLead(id: string, submittedAt: string): Promise<boolean> {
  if (!isLeadId(id)) return false;

  if (!usesBlobStore()) {
    const file = path.join(LOCAL_DIR, `${id}.json`);
    if (!fs.existsSync(file)) return false;
    fs.rmSync(file);
    return true;
  }

  const day = /^\d{4}-\d{2}-\d{2}/.test(submittedAt)
    ? submittedAt.slice(0, 10)
    : new Date().toISOString().slice(0, 10);
  await del(`${PREFIX}${day}/${id}.json`);
  return true;
}

export async function setLeadStatus(
  id: string,
  submittedAt: string,
  status: Lead['status']
): Promise<boolean> {
  if (!isLeadId(id)) return false;

  if (!usesBlobStore()) {
    const file = path.join(LOCAL_DIR, `${id}.json`);
    if (!fs.existsSync(file)) return false;
    const lead = toLead(JSON.parse(fs.readFileSync(file, 'utf-8')), id);
    if (!lead) return false;
    fs.writeFileSync(file, JSON.stringify({ ...lead, status }, null, 2), 'utf-8');
    return true;
  }

  const day = /^\d{4}-\d{2}-\d{2}/.test(submittedAt)
    ? submittedAt.slice(0, 10)
    : new Date().toISOString().slice(0, 10);
  const pathname = `${PREFIX}${day}/${id}.json`;
  const existing = await readBlob(pathname);
  if (!existing) return false;
  await put(pathname, JSON.stringify({ ...existing, status }), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  return true;
}

export function leadsKeyConfigured(): boolean {
  return Boolean(process.env.LEADS_TOKEN);
}

export function authorizeLeadsRequest(candidate: string | null): boolean {
  const expected = process.env.LEADS_TOKEN;
  if (!expected || !candidate) return false;
  const provided = Buffer.from(candidate);
  const actual = Buffer.from(expected);
  if (provided.length !== actual.length) return false;
  return timingSafeEqual(provided, actual);
}

function alertConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.LEAD_ALERT_TO);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

function alertHtml(lead: Lead): string {
  const rows: Array<[string, string]> = [
    ['Reference', lead.id],
    ['Name', lead.name],
    ['Organisation', lead.organisation],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ['Sector', lead.sector],
    ['Wants to improve', lead.improvementArea],
  ];
  if (lead.tierInterest) rows.push(['Tier of interest', lead.tierInterest]);
  if (lead.source === 'test') rows.push(['Note', 'Test submission, not a real lead.']);

  const detail = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#8a8578;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;color:#1a1a1c;font-size:14px">${escapeHtml(value)}</td></tr>`
    )
    .join('');

  return [
    '<div style="font-family:Helvetica,Arial,sans-serif;max-width:640px">',
    '<h2 style="margin:0 0 4px;font-family:Georgia,serif;font-weight:400">New enquiry received</h2>',
    `<p style="margin:0 0 18px;color:#8a8578;font-size:13px">${escapeHtml(lead.submittedAt)}</p>`,
    `<table style="border-collapse:collapse">${detail}</table>`,
    '<h3 style="margin:22px 0 6px;font-family:Georgia,serif;font-weight:400;font-size:16px">Message</h3>',
    `<p style="margin:0;white-space:pre-wrap;color:#1a1a1c;font-size:14px">${escapeHtml(lead.message) || '(none provided)'}</p>`,
    '</div>',
  ].join('');
}

export async function notifyLead(lead: Lead): Promise<AlertResult> {
  if (!alertConfigured()) return 'skipped';
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.LEAD_ALERT_FROM || 'Lucid Elegance <onboarding@resend.dev>',
        to: [process.env.LEAD_ALERT_TO as string],
        subject: `New enquiry ${lead.id} — ${lead.organisation}`,
        html: alertHtml(lead),
        reply_to: lead.email,
      }),
    });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
