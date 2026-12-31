# Souq Point — souq-point.com

Next.js app for **Souq Point / سوق بوينت** at `https://www.souq-point.com`. The public site is a blank "Coming Soon" page until a new one is built. The previous site is in git history at `01f0c72`.

## What runs on souq-point.com

| Path | Served by |
|---|---|
| `/`, `/ar`, `/en` | Coming Soon page (`/` opens `/ar`; other public paths redirect here) |
| `/master`, `/master/*` | Master Admin, proxied from the backend host (`https://mieraf-ksa.com`) |
| `/admin`, `/store/*`, `/join/*`, `/login`, `/storefront` | Merchant login, registration, dashboard, and store previews, proxied the same way |
| `/?store=…` | Redirects to `/storefront?store=…` |
| `/assets/*`, `/api/*`, and other platform files | Proxied from `mieraf-ksa.com` |

Route lists live in `src/lib/env.ts`, rewrites in `next.config.ts`, and the proxy in `src/app/api/[...path]/route.ts`.

## Local run

```bash
npm ci
npm run dev
```

Checks before pushing: `npm run typecheck`, `npm run check:lean`, `npm run build`.

## Deploy

This app has a server proxy, so it needs **Node.js hosting** (for example Hostinger Node.js Web App).

1. Connect the `souq2030m/websouq` repo, branch `main`, to the Node.js app for `souq-point.com`.
2. Build with `npm run build` and start with `npm run start`. Pushing to `main` deploys.
3. Optional variables are in `.env.example`. `NEXT_PUBLIC_*` values are fixed at build time.

Code and file rules: `.cursor/rules/lean-code.mdc`.
