import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const files = [
  "src/components/landing/UsVsThem.tsx",
  "src/components/landing/BentoBuild.tsx",
  "src/components/landing/ProcessDraw.tsx",
  "src/components/Pricing.tsx",
  "src/components/Counters.tsx",
  "src/components/landing/BeforeAfter.tsx",
  "src/components/landing/CursorTour.tsx",
  "src/components/ProjectPortfolio.tsx",
  "src/components/landing/ContactInfo.tsx",
  "src/components/ServicesSwipe.tsx",
  "src/components/DashboardFeatures.tsx",
  "src/components/DualBenefits.tsx",
  "src/components/BenefitsSection.tsx",
  "src/components/Reviews.tsx",
];

function ensureImport(src) {
  if (src.includes("scrollViewport") && /import \{[^}]*scrollViewport[^}]*\} from ["']@\/lib\/motion["']/.test(src)) {
    return src;
  }
  if (/from ["']@\/lib\/motion["']/.test(src)) {
    return src.replace(/import \{([^}]+)\} from ["']@\/lib\/motion["'];/, (m, g) => {
      if (g.includes("scrollViewport")) return m;
      return `import { ${g.trim().replace(/,$/, "")}, scrollViewport } from "@/lib/motion";`;
    });
  }
  if (/from ["']@\/i18n\/config["']/.test(src)) {
    return src.replace(
      /import type \{ Locale \} from ["']@\/i18n\/config["'];/,
      `import type { Locale } from "@/i18n/config";\nimport { scrollViewport } from "@/lib/motion";`,
    );
  }
  return src.replace(
    /from ["']motion\/react["'];/,
    `from "motion/react";\nimport { scrollViewport } from "@/lib/motion";`,
  );
}

for (const rel of files) {
  const p = path.join(root, rel);
  let s = fs.readFileSync(p, "utf8");
  const before = s;

  s = s.replace(
    /useInView\(ref,\s*\{\s*once:\s*(?:true|false),\s*amount:\s*[^}]+\}\)/g,
    "useInView(ref, scrollViewport)",
  );
  s = ensureImport(s);

  s = s.replace(
    /animate=\{inView \? \{ opacity: 1, y: 0 \} : undefined\}/g,
    "animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}",
  );
  s = s.replace(
    /animate=\{inView \? \{ opacity: 1, y: 0, scale: 1 \} : undefined\}/g,
    "animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.985 }}",
  );
  s = s.replace(
    /animate=\{inView \? \{ opacity: 1, x: 0 \} : undefined\}/g,
    "animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}",
  );
  s = s.replace(
    /animate=\{inView \? \{ opacity: 1, scale: 1 \} : undefined\}/g,
    "animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}",
  );
  s = s.replace(
    /animate=\{active \? \{ opacity: 1, y: 0 \} : undefined\}/g,
    "animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}",
  );
  s = s.replace(
    /animate=\{inView \? \{ opacity: 1, y: 14 \} : undefined\}/g,
    "animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}",
  );

  if (s !== before) {
    fs.writeFileSync(p, s);
    console.log("patched", rel);
  } else {
    console.log("nochange", rel);
  }
}
