import {
  BellRing,
  LayoutDashboard,
  MessageCircle,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Truck,
  WalletCards,
} from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { DashboardFeatures } from "@/components/DashboardFeatures";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { OfferBanner } from "@/components/OfferBanner";
import { SuccessLink } from "@/components/landing/SuccessLink";

const icons = [
  LayoutDashboard,
  ShoppingBag,
  Palette,
  WalletCards,
  Truck,
  MessageCircle,
  ShieldCheck,
  BellRing,
];

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);

  const items = [
    { title: t.service1Title, body: t.service1Body },
    { title: t.service2Title, body: t.service2Body },
    { title: t.service3Title, body: t.service3Body },
    { title: t.service4Title, body: t.service4Body },
    { title: t.service5Title, body: t.service5Body },
    { title: t.service6Title, body: t.service6Body },
    { title: t.service7Title, body: t.service7Body },
    { title: t.service8Title, body: t.service8Body },
  ];

  return (
    <>
      <PageHero title={t.servicesPageTitle} subtitle={t.servicesPageSub} eyebrow={t.brand} />
      <OfferBanner locale={locale} />
      <DashboardFeatures locale={locale} />
      <section className="souq-section">
        <div className="souq-container grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, i) => {
            const Icon = icons[i] ?? ShoppingBag;
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <article className="service-grid-card h-full">
                  <span className="service-index">0{i + 1}</span>
                  <span className="icon-badge mb-4">
                    <Icon size={20} strokeWidth={2.15} />
                  </span>
                  <h2 className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{item.title}</h2>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[color:rgba(6,42,50,0.84)]">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="souq-container mt-12 text-center">
          <SuccessLink href={`/${locale}/contact`} className="btn btn-primary btn-shine" successLabel={t.clickSuccess}>
            {t.ctaRequestInvite}
          </SuccessLink>
        </div>
      </section>
    </>
  );
}
