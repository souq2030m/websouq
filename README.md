# Souq Platform — Marketing Website

Arabic-first bilingual marketing site for **Souq Platform / منصة سوق** (Saudi multi-store e-commerce SaaS).

## Phase 1 rules

- **No database** — static/JAMstack marketing site
- Deploy on **Vercel** first (free domain/hosting)
- Move to **Hostinger** later without redesign (env-based platform URLs)
- Global **theme tokens** for colors / fonts / backgrounds (`src/lib/theme.ts`)
- Customers request invite here → Master sends `/store/register?invite=…` → Master gets notification on register

## Pages

| Route | Page |
|-------|------|
| `/ar` `/en` | Home (hero, counters, services swipe, reviews, FAQ) |
| `/ar/about` `/en/about` | About |
| `/ar/services` `/en/services` | Services |
| `/ar/projects` `/en/projects` | Live merchant projects |
| `/ar/contact` `/en/contact` | Invite request + onboarding flow |

Default locale: **Arabic (`ar`)**.

## Local run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → redirects to `/ar`.

## Vercel deploy

1. Push repo to GitHub
2. Import in Vercel
3. Set env vars from `.env.example`
4. Optional: set `NEXT_PUBLIC_LEAD_WEBHOOK_URL` for form → Master notify (else mailto fallback)

## Theme changes (later)

Edit `src/lib/theme.ts` — all UI reads CSS variables. Ready for a future Theme Studio UI.
