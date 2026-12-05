import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import enquiriesHandler from './api/enquiries';
import leadsHandler from './api/leads';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  // Same handlers Vercel runs, so local behaviour matches production.
  app.post('/api/enquiries', (req: Request, res: Response) => {
    void enquiriesHandler(req, res);
  });

  app.all('/api/leads', (req: Request, res: Response) => {
    void leadsHandler(req, res);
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
    const store = process.env.BLOB_READ_WRITE_TOKEN ? 'Vercel Blob' : 'local .data directory';
    console.log(`Lucid Elegance server listening on http://0.0.0.0:${port} (leads: ${store})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
