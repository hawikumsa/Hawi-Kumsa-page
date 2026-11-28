import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryRecord {
  id: string;
  name: string;
  organisation: string;
  email: string;
  phone: string;
  sector: string;
  improvementArea: string;
  message: string;
  tierInterest?: string;
  submittedAt: string;
}

const memoryStore: EnquiryRecord[] = [];
const DATA_DIR = path.join(__dirname, '.data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

function persistEnquiry(record: EnquiryRecord): void {
  memoryStore.push(record);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let existing: EnquiryRecord[] = [];
    if (fs.existsSync(ENQUIRIES_FILE)) {
      const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    }
    existing.push(record);
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch {
    // Retain in memory if local disk write is unavailable
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/enquiries', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    // Honeypot check: bots fill hidden field
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: 'LE-CONFIRMED',
        receivedAt: new Date().toISOString(),
      });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const organisation = typeof body.organisation === 'string' ? body.organisation.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const sector = typeof body.sector === 'string' ? body.sector.trim() : '';
    const improvementArea =
      typeof body.improvementArea === 'string' ? body.improvementArea.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const tierInterest =
      typeof body.tierInterest === 'string' ? body.tierInterest.trim() : undefined;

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
    const record: EnquiryRecord = {
      id: referenceId,
      name,
      organisation,
      email,
      phone,
      sector,
      improvementArea,
      message,
      tierInterest,
      submittedAt: new Date().toISOString(),
    };

    persistEnquiry(record);

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt: record.submittedAt,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Lucid Elegance server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
