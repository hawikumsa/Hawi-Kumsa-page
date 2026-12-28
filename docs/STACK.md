# Stack

## Runtime and framework

| Layer | Choice | Version |
| --- | --- | --- |
| Node | Node | 24 |
| Package manager | pnpm | 12.26.0 |
| Framework | Next.js App Router | 16.5.0 |
| UI | React | 19.3.1 |
| Language | TypeScript, strict | 5.9.3 |
| Styling | Tailwind CSS 4 plus a small token layer in `app/globals.css` | 4.3.5 |

Next.js is pinned rather than floated. Read the local guides in
`node_modules/next/dist/docs/` before using an API that may have changed in this
release.

## Data and services

| Concern | Choice |
| --- | --- |
| Database | PostgreSQL, accessed through `@neondatabase/serverless` and Drizzle ORM |
| Schema | `lib/db/schema.ts`; generated SQL in `drizzle/` |
| PDF | `@react-pdf/renderer` in `lib/pdf/ReportDocument.tsx` |
| Email | Resend in `lib/email/send.ts` |
| Narrative | Google Gemini through `@google/genai`, with a deterministic fallback in `lib/ai/fallback.ts` |
| Bot protection | Cloudflare Turnstile, optional |
| Calendar | Cal.com embed, optional |

Every external service is optional at runtime. Missing keys degrade to a local
result, a stored lead without an alert, or an unsent email rather than a hard
failure. See `.env.example`.

## Testing and quality

| Concern | Tool |
| --- | --- |
| Unit and rule tests | Vitest 3 |
| Browser tests | Playwright 1.65 |
| Accessibility | axe-core through `@axe-core/playwright` |
| Lint | ESLint 9 with `eslint-config-next` |
| Copy rules | `scripts/copy-lint.ts` |
| Formatting | Prettier 3 |

## Design system

The site is a light editorial catalogue with deliberate charcoal insets. Tokens
live at the top of `app/globals.css`:

- `--paper` warm chalk, `--paper-deep` Portland stone
- `--ink` and `--ink-soft` charcoal
- `--accent` racing green, `--accent-deep`, `--accent-light` sage for dark blocks
- `--muted`, `--muted-dark`, `--muted-on-dark`
- hairline `--line` and `--line-soft`

`.on-dark` locally re-states the tokens for charcoal blocks. Border radius is
2px or less; there are no gradients or pill shapes. Type is Instrument Serif
for display, Instrument Sans for body and IBM Plex Mono for metadata.
