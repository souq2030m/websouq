const fs = require("fs");
const vm = require("vm");

const dictPath = require("path").join(__dirname, "recovered-dictionary.ts");
let code = fs.readFileSync(dictPath, "utf8");
code = code
  .replace(/^import type \{ Locale \} from "\.\/config";\n/m, "")
  .replace(/export function getDict[\s\S]*/m, "")
  .replace(/export type DictKey[\s\S]*/m, "")
  .replace(/type DictShape[\s\S]*?;\n\n/, "const DictShape = null;\n");

const ctx = { module: { exports: {} } };
vm.createContext(ctx);
vm.runInContext(code, ctx);
const en = ctx.en;

const required = fs
  .readFileSync(require("path").join(__dirname, "extract-dict-keys.js"), "utf8");
// re-run walk inline
function walk(d, keys) {
  const path = require("path");
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory() && e.name !== "node_modules") walk(p, keys);
    else if (/\.(tsx|ts)$/.test(e.name)) {
      const c = fs.readFileSync(p, "utf8");
      for (const m of c.matchAll(/\bt\.([a-zA-Z_][a-zA-Z0-9_]*)/g)) keys.add(m[1]);
      for (const m of c.matchAll(/\bt\[(?:'|")([a-zA-Z_][a-zA-Z0-9_]*)(?:'|")\]/g)) keys.add(m[1]);
    }
  }
}
const need = new Set();
walk(require("path").join(__dirname, "../src"), need);

const enKeys = new Set(Object.keys(en));
const missingInEn = [...need].filter((k) => !enKeys.has(k));
const extraInEn = [...enKeys].filter((k) => !need.has(k));

console.log("en keys:", enKeys.size);
console.log("required:", need.size);
console.log("missing:", missingInEn.join(", ") || "(none)");
console.log("extra:", extraInEn.join(", ") || "(none)");