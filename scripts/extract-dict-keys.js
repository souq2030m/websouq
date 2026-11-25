const fs = require("fs");
const path = require("path");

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

const keys = new Set();
walk(path.join(__dirname, "../src"), keys);
console.log([...keys].sort().join("\n"));
console.log("--- count:", keys.size);