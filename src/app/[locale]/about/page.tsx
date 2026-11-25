import Image from "next/image";
import { Building2, LayoutDashboard, ShoppingBag, Store } from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Partners } from "@/components/Partners";
import { OfferBanner } from "@/components/OfferBanner";
import { SuccessLink } from "@/components/landing/SuccessLink";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);

  const pillars = [
    { icon: LayoutDashboard, title: t.aboutModelMaster, body: t.aboutModelMasterBody },
    { icon: Store, title: t.aboutModelStore, body: t.aboutModelStoreBody },
    { icon: ShoppingBag, title: t.aboutModelFront, body: t.aboutModelFrontBody },
  ];

  const values = [t.aboutValue1, t.aboutValue2, t.aboutValue3, t.aboutValue4];

  return (
    <>
      <PageHero title={t.aboutPageTitle} subtitle={t.aboutPageSub} eyebrow={t.brand} />
      <OfferBanner locale={locale} />

      <section className="souq-section">
        <div className="souq-container grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-[color:var(--souq-border)] shadow-[0_30px_80px_rgba(6,53,64,0.12)]">
              <Image
                src="/images/hero-souq.jpg"
                alt=""
                width={900}
                height={700}
                className="h-full min-h-[320px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(6,53,64,0.88)] to-transparent p-6 text-white">
                <p className="font-display text-2xl font-bold">{t.brand}</p>
                <p className="mt-1 text-sm text-white/80">{t.footerTagline}</p>
              </div>
            </div>
          </Reveal>
          <div className="space-y-5">
            <Reveal delay={0.08}>
              <div className="glass p-7">
                <span className="icon-badge mb-4">
                  <Building2 size={20} strokeWidth={2.15} />
                </span>
                <h2 className="font-display text-2xl font-bold text-[color:var(--souq-deep)]">{t.aboutMissionTitle}</h2>
                <p className="mt-3 font-medium leading-relaxed text-[color:rgba(6,42,50,0.86)]">{t.aboutMissionBody}</p>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="glass p-7">
                <h2 className="font-display text-2xl font-bold text-[color:var(--souq-deep)]">{t.aboutValuesTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {values.map((v) => (
                    <li key={v} className="flex gap-3 text-[color:var(--souq-deep)]">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[color:var(--souq-gold)]" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="souq-section" style={{ background: "var(--bg-section-alt)" }}>
        <div className="souq-container">
          <Reveal>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.aboutModelTitle}</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <article className="service-grid-card h-full">
                  <span className="service-index">0{i + 1}</span>
                  <span className="icon-badge mb-4">
                    <Icon size={20} strokeWidth={2.15} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{title}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[color:rgba(6,42,50,0.84)]">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <SuccessLink href={`/${locale}/contact`} className="btn btn-primary btn-shine" successLabel={t.clickSuccess}>
              {t.ctaRequestInvite}
            </SuccessLink>
          </div>
        </div>
      </section>

      <Partners locale={locale} />
    </>
  );
}
