# Security — souq-point.com

- Never commit `.env`, `.env.local`, API keys, passwords, or private keys. Use `.env.example` as the template.
- This app has no login of its own. The platform backend authenticates every proxied request.
- Proxy only the paths allowed in `src/lib/env.ts`.
- If a secret leaks, rotate it at the provider and update the hosting environment variables.
