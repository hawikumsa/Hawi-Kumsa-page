# Lucid Elegance

The website for Lucid Elegance, an independent brand, market and launch advisory
practice in Addis Ababa led by Hawi Kumsa: research-led advisory for
organisations, public-facing initiatives and brand-led programmes, and a
seven-day external assessment for single-site businesses (hotels, restaurants,
clinics, property, event venues and other customer-facing services). London
standards, applied locally.

The design is a London editorial and civic-modernist catalogue: warm chalk
paper, Portland-stone secondary surfaces, charcoal ink, hairline rules and a
single racing-green accent. Instrument Serif, Instrument Sans and IBM Plex Mono
carry the type system.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict
- Tailwind CSS 4
- Drizzle ORM with PostgreSQL (Neon serverless driver)
- React PDF for the Self-Check report
- Resend for transactional email
- Google Gemini for optional narrative drafting, with a fixed fallback
- Cloudflare Turnstile and Cal.com embeds
- Vitest, Playwright and axe-core

## Local development

Requirements: Node 24 and pnpm 12.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The app runs at <http://localhost:3000>. The Self-Check works without a
database: results and answers are kept in the browser session. A database,
Gemini key and Resend key are only needed for stored leads, AI narratives and
emailed reports.

### Environment

Copy `.env.example` to `.env.local` (never commit `.env.local` or any real key). Every variable is optional for basic local browsing, and each integration activates automatically once configured:

| Variable | Required for | Notes |
| --- | --- | --- |
| `GEMINI_API_KEY` | AI narrative drafting | Create a key in [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | AI narrative drafting | Must be set alongside `GEMINI_API_KEY` (default in `.env.example`: `gemini-2.5-flash`) |
| `DATABASE_URL` | Storing leads, submissions & AI logs | PostgreSQL connection string (Neon serverless driver) |
| `RESEND_API_KEY` | Emailing PDF reports & lead alerts | From [Resend](https://resend.com) |
| `EMAIL_FROM` | Outbound email sender | Verified sender address (defaults to `hawi@lucidelegance.et` in `.env.example`) |
| `LEAD_ALERT_TO` | Internal lead alert emails | Recipient address for new enquiry alerts |
| `LEAD_VIEWER_TOKEN` | Reading stored leads | Token for `/api/leads/view` |
| `TURNSTILE_SECRET_KEY` | Server-side bot verification | Cloudflare Turnstile secret; skipped when unset |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile widget on forms | Cloudflare Turnstile public site key |
| `NEXT_PUBLIC_CAL_EVENT_URL` | Booking calendar embed | Cal.com event URL rendered on `/enquire` |
| `CRON_SECRET` | Retention cleanup endpoint | Bearer secret for `/api/cron/retention` |
| `RETENTION_DAYS` | Retention cleanup window | Days to retain records (defaults to `365`) |
| `IP_HASH_SALT` | Rate-limit IP hashing | Secret salt for hashing client IPs |
| `SIMULATION_ENABLED` | Self-Check impact simulation | Enabled unless set to `false` |

#### Setting up Google Gemini (AI narratives)

1. Open [Google AI Studio](https://aistudio.google.com/apikey) and create an API key.
2. Add both `GEMINI_API_KEY` and `GEMINI_MODEL` (for example `gemini-2.5-flash`) to `.env.local`:

```bash
GEMINI_API_KEY=your-api-key-here
GEMINI_MODEL=gemini-2.5-flash
```

3. Restart `pnpm dev`.

If either variable is missing, or if a Gemini request times out or fails schema validation, `/api/narrative` automatically falls back to the deterministic local narrative in `lib/ai/fallback.ts`.

#### Setting up the database (Neon / PostgreSQL)

1. Create a PostgreSQL database (such as a [Neon](https://neon.tech) project) and copy the connection string into `DATABASE_URL` in `.env.local`.
2. Apply the Drizzle migrations:

```bash
pnpm db:migrate
```

#### Setting up email delivery (Resend)

1. Create an API key in [Resend](https://resend.com) and verify your sending domain.
2. Set `RESEND_API_KEY`, `EMAIL_FROM`, and `LEAD_ALERT_TO` in `.env.local`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Two ways to work, the six-moment customer walk, process, proof, scope builder and quick enquiry |
| `/method` | The five standards, the assessment week and the four-phase advisory arc |
| `/engagements` | Assessment bands (no public prices), the advisory arc, optional additions and how fees are set |
| `/proof` | Verification ledger and what can be claimed |
| `/hawi` | Founder profile and credentials |
| `/faq` | Common questions |
| `/enquire` | Full enquiry and calendar |
| `/check` | The sector-aware sixteen-question Self-Check |
| `/check/impact` | Simulated outcomes and what each customer is worth |
| `/check/result` | Score, burning issues and report email |
| `/library` | Checklist placeholder, linked from the footer only |
| `/privacy`, `/terms`, `/cookies`, `/nda` | Legal drafts |

`/pricing` permanently redirects to `/engagements`; public fees are quoted only
in the written proposal.

## Deploying to Vercel

The repository is a standard Next.js app; Vercel builds it with `pnpm build` and
serves it with the default Node runtime. No build-time environment variables are
required: every integration degrades gracefully when its key is absent.

1. Import the GitHub repository into Vercel (or push to `main` if it is already
   connected, which triggers a production deployment).
2. Add the server variables from `.env.example` under Project Settings →
   Environment Variables (Production and Preview). At minimum for a live
   Self-Check: `IP_HASH_SALT`, `CRON_SECRET`. For
   stored leads, AI narratives and emailed reports, also set `DATABASE_URL`,
   `LEAD_VIEWER_TOKEN`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `RESEND_API_KEY`,
   `EMAIL_FROM`, `LEAD_ALERT_TO`, `TURNSTILE_SECRET_KEY`,
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `NEXT_PUBLIC_CAL_EVENT_URL`.
3. Run the Drizzle migrations once against the production database, from a
   machine that has `DATABASE_URL` set: `pnpm db:migrate`.
4. `vercel.json` registers the nightly retention cron at
   `/api/cron/retention`. Vercel sends `CRON_SECRET` as a Bearer token; the
   route returns 503 while the secret is unset.
5. Point the domain `lucidelegance.et` at the project once the preview is
   approved. `content/site.ts` holds the canonical URL used by metadata,
   `robots.txt` and the sitemap.

## Scripts

```bash
pnpm dev            # development server
pnpm build          # production build
pnpm start          # production server
pnpm typecheck      # tsc --noEmit
pnpm lint           # ESLint
pnpm lint:copy      # British English and banned-word checks
pnpm test:unit      # Vitest unit tests
pnpm test:e2e       # Playwright end-to-end tests
pnpm test:a11y      # Playwright + axe WCAG A/AA checks
pnpm db:generate    # generate a Drizzle migration
pnpm db:migrate     # apply migrations
```

On macOS 13 the bundled Playwright Chromium cannot run. The Playwright config
uses the installed Google Chrome automatically on macOS; set
`PLAYWRIGHT_CHANNEL=chrome` to force it, or run `pnpm exec playwright install
chromium` on a supported platform.

## Content status

Sample Hotel A, the one hundred simulated guests and the figures used in the
story are illustrative. They are labelled in the interface and are not claims
about real clients. The verification ledger records what has and has not been
confirmed.

No analytics or advertising cookies are used. The only third-party embeds are
Cal.com and Cloudflare Turnstile, loaded only where they are needed.
