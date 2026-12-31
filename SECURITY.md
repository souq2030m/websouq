# Security — Souq Point marketing site

- Never commit `.env`, `.env.local`, API keys, passwords, or private keys. Use `.env.example` as the template.
- `data/` holds saved content, uploads, and customer support tickets. Keep it out of git.
- Customizer writes require a SuperAdmin session from email OTP. In production the login stays closed until `RESEND_API_KEY` is set.
- Use a random `ADMIN_SESSION_SECRET` of at least 32 characters.
- If a secret leaks, rotate it at the provider and update the hosting environment variables.
