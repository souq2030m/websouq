const fs = require("fs");
const path = require("path");

function keysFromDict(file) {
  const text = fs.readFileSync(file, "utf8");
  const enBlock = text.split("const ar:")[0];
  const m = enBlock.match(/const en = \{([\s\S]*?)\} as const/);
  if (!m) throw new Error("no en block");
  const keys = new Set();
  for (const line of m[1].split("\n")) {
    const km = line.match(/^\s+([a-zA-Z_][a-zA-Z0-9_]*):/);
    if (km) keys.add(km[1]);
  }
  return keys;
}

function walk(d, keys) {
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
walk(path.join(__dirname, "../src"), need);
const en = keysFromDict(path.join(__dirname, "../src/i18n/dictionary.ts"));

const missing = [...need].filter((k) => !en.has(k)).sort();
const extra = [...en].filter((k) => !need.has(k)).sort();
console.log("en:", en.size, "need:", need.size);
console.log("missing:", missing.join("\n") || "(none)");
console.log("extra count:", extra.length);