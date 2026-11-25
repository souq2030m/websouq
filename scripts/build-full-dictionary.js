const fs = require("fs");
const path = require("path");

const outPath = path.join(__dirname, "../src/i18n/dictionary.ts");
let content = fs.readFileSync(path.join(__dirname, "dict-write-2.ts"), "utf8");

const enOld = `  heroEyebrow: "SOUQ PLATFORM",
  heroTitle: "One control plane for every Saudi store",
  heroSub:
    "Launch isolated merchant storefronts with Master Admin, bilingual commerce, and Saudi-ready payments and shipping — invite-only onboarding.",
  heroSecondary: "See live merchants",`;

const arOld = `  heroEyebrow: "منصة سوق للمؤسسات",
  heroTitle: "لوحة تحكم واحدة لكل متاجر المملكة",
  heroSub:
    "أطلق متاجر إلكترونية معزولة مع لوحة الماستر، وتجارة ثنائية اللغة، ومدفوعات وشحن جاهزة للسعودية — التسجيل عبر دعوة فقط.",
  heroSecondary: "شاهد المتاجر الحية",`;

const enNew = fs.readFileSync(path.join(__dirname, "patch-en.txt"), "utf8").trimEnd();
const arNew = fs.readFileSync(path.join(__dirname, "patch-ar.txt"), "utf8").trimEnd();

if (!content.includes(enOld)) throw new Error("EN anchor missing");
if (!content.includes(arOld)) throw new Error("AR anchor missing");
content = content.replace(enOld, enNew);
content = content.replace(arOld, arNew);

const supplementalEn = require("./supplemental-en.json");
const supplementalAr = require("./supplemental-ar.json");

function formatEntries(extra) {
  return Object.entries(extra)
    .map(([k, v]) => {
      if (v.includes("\n")) return `  ${k}:\n    ${JSON.stringify(v)},`;
      return `  ${k}: ${JSON.stringify(v)},`;
    })
    .join("\n");
}

function injectIntoObject(text, marker, extra) {
  const needle = marker;
  const idx = text.indexOf(needle);
  if (idx === -1) throw new Error(`Marker not found: ${marker}`);
  const insertAt = text.lastIndexOf("\n", idx);
  const block = `\n${formatEntries(extra)}\n`;
  return text.slice(0, insertAt) + block + text.slice(insertAt);
}

content = injectIntoObject(content, "\n} as const;\n\ntype DictShape", supplementalEn);
content = injectIntoObject(content, "\n};\n\nexport type DictKey", supplementalAr);

fs.writeFileSync(outPath, content, "utf8");
console.log("Wrote", outPath, content.length);