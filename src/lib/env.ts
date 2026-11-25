export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  platformOrigin: process.env.NEXT_PUBLIC_PLATFORM_ORIGIN || "https://mieraf-ksa.com",
  onboardingPath: process.env.NEXT_PUBLIC_ONBOARDING_PATH || "/store/register",
  masterLoginPath: process.env.NEXT_PUBLIC_MASTER_LOGIN_PATH || "/master/login",
  storeLoginPath: process.env.NEXT_PUBLIC_STORE_LOGIN_PATH || "/admin",
  leadWebhookUrl: process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL || "",
  leadEmail: process.env.NEXT_PUBLIC_LEAD_EMAIL || "master@unityteck.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+966500000000",
  officeCity: process.env.NEXT_PUBLIC_OFFICE_CITY || "Riyadh",
  officeCityAr: process.env.NEXT_PUBLIC_OFFICE_CITY_AR || "الرياض",
  officeHours: process.env.NEXT_PUBLIC_OFFICE_HOURS || "Sun – Thu · 9 AM – 6 PM",
  officeHoursAr: process.env.NEXT_PUBLIC_OFFICE_HOURS_AR || "الأحد – الخميس · ٩ ص – ٦ م",
  liveStores: {
    flowers: process.env.NEXT_PUBLIC_LIVE_STORE_FLOWERS || "https://giftshop-sa.com/",
    coffee: process.env.NEXT_PUBLIC_LIVE_STORE_COFFEE || "https://mieraf-ksa.com/",
    auto: process.env.NEXT_PUBLIC_LIVE_STORE_AUTO || "https://tanjeedmakkah.com/",
  },
};

export function platformUrl(path = "") {
  const base = siteConfig.platformOrigin.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export function onboardingUrl(invite?: string) {
  const path = siteConfig.onboardingPath;
  if (invite) return platformUrl(`${path}?invite=${encodeURIComponent(invite)}`);
  return platformUrl(path);
}
