import crypto from 'node:crypto';

interface VercelRequestLike {
  method?: string;
  body?: unknown;
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (data: unknown) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function handler(req: VercelRequestLike, res: VercelResponseLike): void {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  let parsedBody: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      parsedBody = {};
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body as Record<string, unknown>;
  }

  const honeypot = typeof parsedBody.website === 'string' ? parsedBody.website.trim() : '';
  if (honeypot.length > 0) {
    res.status(200).json({
      ok: true,
      referenceId: 'LE-CONFIRMED',
      receivedAt: new Date().toISOString(),
    });
    return;
  }

  const name = typeof parsedBody.name === 'string' ? parsedBody.name.trim() : '';
  const organisation =
    typeof parsedBody.organisation === 'string' ? parsedBody.organisation.trim() : '';
  const email = typeof parsedBody.email === 'string' ? parsedBody.email.trim() : '';
  const phone = typeof parsedBody.phone === 'string' ? parsedBody.phone.trim() : '';
  const sector = typeof parsedBody.sector === 'string' ? parsedBody.sector.trim() : '';
  const improvementArea =
    typeof parsedBody.improvementArea === 'string' ? parsedBody.improvementArea.trim() : '';

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = 'Please enter your full name.';
  }
  if (organisation.length < 2) {
    fieldErrors.organisation = 'Please enter your business or organisation name.';
  }
  if (!EMAIL_RE.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }
  if (phone.replace(/[^\d+]/g, '').length < 7) {
    fieldErrors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!sector) {
    fieldErrors.sector = 'Please select your business sector.';
  }
  if (!improvementArea) {
    fieldErrors.improvementArea = 'Please select what you would like to improve.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: 'Please review the highlighted fields before submitting.',
      fieldErrors,
    });
    return;
  }

  const referenceId = `LE-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  res.status(201).json({
    ok: true,
    referenceId,
    receivedAt,
  });
}
