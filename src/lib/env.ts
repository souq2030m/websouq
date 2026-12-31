const trimSlash = (url: string) => url.replace(/\/$/, "");

export const siteConfig = {
  siteUrl: trimSlash(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.NODE_ENV === "production" ? "https://www.souq-point.com" : "http://localhost:3000"),
  ),
  platformOrigin: trimSlash(process.env.NEXT_PUBLIC_PLATFORM_ORIGIN || "https://mieraf-ksa.com"),
  onboardingPath: process.env.NEXT_PUBLIC_ONBOARDING_PATH || "/store/register",
  leadWebhookUrl: process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL || "",
  leadEmail: process.env.NEXT_PUBLIC_LEAD_EMAIL || "souq2030m@gmail.com",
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

/** Platform pages served on this domain. Keep in sync with the platform's src/status/routes.ts. */
export const PLATFORM_PAGES = [
  "master",
  "admin",
  "store",
  "storefront",
  "login",
  "register",
  "join",
  "j",
  "onboard",
  "auth",
  "platform-blog",
  "coffee",
  "bleco",
  "car",
  "cars",
  "flowers",
  "hadaya",
];

/** Static files used by those pages. */
export const PLATFORM_ASSETS = [
  "assets",
  "images",
  "fonts",
  "currency",
  "storage",
  "src",
  "hero-frames",
  "payment-methods",
  "shipping-methods",
  "theme-mockups",
  "coffee-theme-refs",
  "pptx-studio-pack",
  "souqdesign-ppt2",
  "souqdesign-pptx",
];

/** Single files at the platform root. */
export const PLATFORM_ROOT_FILE_PATTERN = "[^/]+\\.(?:jpe?g|png|webp|ico)|(?:vite-chunk-resolve|spa-bundle|chunk)[\\w-]*\\.php|[\\w][\\w.-]*-[\\w-]+\\.js";
export const PLATFORM_ROOT_FILE = new RegExp(`^(?:${PLATFORM_ROOT_FILE_PATTERN})$`);

export function onboardingUrl() {
  const path = siteConfig.onboardingPath;
  return `${siteConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
