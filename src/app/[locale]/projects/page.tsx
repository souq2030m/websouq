import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { PageHero } from "@/components/PageHero";
import { ProjectPortfolio } from "@/components/ProjectPortfolio";
import { OfferBanner } from "@/components/OfferBanner";
import { SuccessLink } from "@/components/landing/SuccessLink";

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);

  return (
    <>
      <PageHero
        locale={locale}
        pageId="projects"
        title={t.projectsPageTitle}
        subtitle={t.projectsPageSub}
        eyebrow={t.brand}
        image="/images/souq-parallax-scale.webp"
        breadcrumbLabel={t.projectsPageTitle}
      />
      <OfferBanner locale={locale} />
      <ProjectPortfolio locale={locale} showHeader={false} />
      <section className="souq-section !pt-0">
        <div className="souq-container text-center">
          <SuccessLink href={`/${locale}/contact`} className="btn btn-primary btn-shine" successLabel={t.clickSuccess}>
            {t.ctaRequestInvite}
          </SuccessLink>
        </div>
      </section>
    </>
  );
}
