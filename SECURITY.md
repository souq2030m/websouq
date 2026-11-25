# Security — Souq marketing site

## Never commit
- `.env`, `.env.local`, `.env.souq.local`
- FTP / DB / panel passwords
- Private keys (`*.pem`, `*.key`)

## Local secrets
| File | Purpose |
|------|---------|
| `.env.local` | Public site URLs for `npm run dev` (no secrets) |
| `.env.souq.local` | Hostinger FTP for `npm run deploy:souq-subdomain` |

Copy templates:
```bash
cp .env.example .env.local
cp .env.souq.example .env.souq.local
```

## Deploy
```bash
npm run deploy:souq-subdomain
```
Reads credentials only from `.env.souq.local`.

## Rotate if leaked
If a password was pasted in chat or a screenshot:
1. hPanel → FTP Accounts → Change password
2. Update `.env.souq.local` only
3. Do not put the new password in docs, README, or commits
