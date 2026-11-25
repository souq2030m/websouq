import { BellRing, Link2, ShieldCheck, UserRoundPlus } from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { PageHero } from "@/components/PageHero";
import { InviteForm } from "@/components/InviteForm";
import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { OfferBanner } from "@/components/OfferBanner";
import { onboardingUrl, platformUrl, siteConfig } from "@/lib/env";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);

  const steps = [
    { icon: UserRoundPlus, text: t.contactFlow1 },
    { icon: ShieldCheck, text: t.contactFlow2 },
    { icon: Link2, text: t.contactFlow3 },
    { icon: BellRing, text: t.contactFlow4 },
  ];

  return (
    <>
      <PageHero title={t.contactPageTitle} subtitle={t.contactPageSub} eyebrow={t.ctaRequestInvite} />
      <OfferBanner locale={locale} />
      <section className="souq-section">
        <div className="souq-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-[color:var(--souq-deep)]">{t.contactFlowTitle}</h2>
            </Reveal>
            <ol className="mt-6 space-y-4">
              {steps.map(({ icon: Icon, text }, i) => (
                <Reveal key={text} delay={i * 0.06}>
                  <li className="glass flex gap-4 p-4">
                    <span className="icon-badge shrink-0">
                      <Icon size={18} strokeWidth={2.15} />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[color:var(--souq-mid)]">0{i + 1}</p>
                      <p className="mt-1 font-semibold text-[color:var(--souq-deep)]">{text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.2}>
              <div className="mt-6 space-y-3 text-sm font-medium text-[color:rgba(6,42,50,0.82)]">
                <p>
                  <a className="font-semibold text-[color:var(--souq-accent)] underline-offset-2 hover:underline" href={onboardingUrl()}>
                    {siteConfig.platformOrigin}
                    {siteConfig.onboardingPath}
                  </a>
                </p>
                <p>
                  <a
                    className="font-semibold text-[color:var(--souq-accent)] underline-offset-2 hover:underline"
                    href={platformUrl(siteConfig.storeLoginPath)}
                  >
                    {t.ctaPlatformLogin}
                  </a>
                </p>
                <div className="pt-2">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[color:var(--souq-mid)]">{t.footerSocial}</p>
                  <SocialLinks />
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <InviteForm locale={locale} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
