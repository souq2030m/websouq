"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { siteConfig } from "@/lib/env";

type Status = "idle" | "loading" | "success" | "error";

export function InviteForm({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      if (siteConfig.leadWebhookUrl) {
        const res = await fetch(siteConfig.leadWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "souq-web",
            locale,
            notifyMaster: true,
            ...data,
          }),
        });
        if (!res.ok) throw new Error("webhook failed");
      } else {
        // Phase 1 fallback: mailto handoff (no database)
        const subject = encodeURIComponent(`[Souq Invite Request] ${String(data.business || "")}`);
        const body = encodeURIComponent(
          Object.entries(data)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\n") + `\n\nlocale: ${locale}\nnotifyMaster: true`
        );
        window.location.href = `mailto:${siteConfig.leadEmail}?subject=${subject}&body=${body}`;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="glass p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-[color:var(--souq-success)]" size={36} />
        <h3 className="font-display text-2xl font-semibold">{t.formSuccessTitle}</h3>
        <p className="mt-2 text-[color:var(--souq-text-muted)]">{t.formSuccessBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass grid gap-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">{t.formName}</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="business">{t.formBusiness}</label>
          <input id="business" name="business" required />
        </div>
        <div className="field">
          <label htmlFor="email">{t.formEmail}</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="phone">{t.formPhone}</label>
          <input id="phone" name="phone" required autoComplete="tel" placeholder="+966" />
        </div>
        <div className="field">
          <label htmlFor="city">{t.formCity}</label>
          <input id="city" name="city" required />
        </div>
        <div className="field">
          <label htmlFor="preferredLang">{t.formLang}</label>
          <select id="preferredLang" name="preferredLang" defaultValue={locale}>
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">{t.formMessage}</label>
        <textarea id="message" name="message" rows={4} required />
      </div>
      <p className="text-sm text-[color:var(--souq-text-muted)]">{t.formNote}</p>
      {status === "error" && <p className="text-sm text-[color:var(--souq-danger)]">{t.formError}</p>}
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "loading"}>
        {status === "loading" ? <LoaderCircle className="animate-spin" size={17} /> : <Send size={17} />}
        {t.formSubmit}
      </button>
    </form>
  );
}
