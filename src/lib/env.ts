const trimSlash = (url: string) => url.replace(/\/$/, "");

export const siteConfig = {
  siteUrl: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://www.souq-point.com"),
  platformOrigin: trimSlash(process.env.NEXT_PUBLIC_PLATFORM_ORIGIN || "https://mieraf-ksa.com"),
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
