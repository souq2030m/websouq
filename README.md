# Souq Point — Marketing Website

Arabic-first bilingual (AR/EN) Next.js site for **Souq Point / سوق بوينت** at `https://www.souq-point.com`.

## What runs on souq-point.com

| Path | Served by |
|---|---|
| `/`, `/ar/*`, `/en/*` | This marketing site (`/` opens `/ar`) |
| `/master`, `/master/*` | Master Admin, proxied from the backend host (`https://mieraf-ksa.com`) |
| `/admin`, `/store/*`, `/join/*`, `/login`, `/storefront` | Merchant login, registration, dashboard, and store previews, proxied the same way |
| `/?store=…` | Redirects to `/storefront?store=…` |
| `/assets/*` and other platform files | Proxied from `mieraf-ksa.com` (files in `public/` win) |
| `/ar/sp-admin-gate` | Hidden login for this site's customizer |

Route lists live in `src/lib/env.ts`; rewrites live in `next.config.ts`.

## Local run

```bash
npm ci
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL=http://localhost:3000
npm run dev
```

Checks before pushing: `npm run typecheck`, `npm run check:lean`, `npm run build`.

## Deploy

This app has server API routes, so it needs **Node.js hosting** (for example Hostinger Node.js Web App). Uploading static files over FTP is not enough.

1. Connect the `souq2030m/websouq` repo, branch `main`, to the Node.js app for `souq-point.com`.
2. Build with `npm run build` and start with `npm run start`.
3. Set the variables from `.env.example` before building. `NEXT_PUBLIC_*` values are fixed at build time.
4. Set `SITE_DATA_DIR` to a writable folder outside the app so customizer content, uploads, and support tickets survive redeploys.
5. Deploy the platform (`souq2030m/souq`) build that supports `souq-point.com` **before** pushing this site. An older platform build sends `/master` back to `mieraf-ksa.com` and cannot find merchants on the generic `/store/login`.

## Folders

| Folder | Contents |
|---|---|
| `src/app/[locale]/` | Pages |
| `src/app/api/` | Server routes |
| `src/components/<area>/` | UI components |
| `src/lib/` | Helpers, data, server storage |
| `src/i18n/` | Translations |
| `public/images/`, `public/logos/`, `public/videos/` | Media |
| `scripts/<area>/` | Reusable scripts |
| `docs/` | Specs |

Code and file rules: `.cursor/rules/lean-code.mdc`.
