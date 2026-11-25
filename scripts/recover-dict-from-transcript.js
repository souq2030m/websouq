const fs = require("fs");

const root = "C:/Users/saad/.cursor/projects/d-sueman-SOUQWEB/agent-transcripts";

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = require("path").join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".jsonl")) out.push(p);
  }
}
const files = [];
walk(root, files);

let best = "";
for (const p of files) for (const line of fs.readFileSync(p, "utf8").split(/\n/).filter(Boolean)) {
  const o = JSON.parse(line);
  const content = o.message?.content;
  if (!Array.isArray(content)) continue;
  for (const c of content) {
    if (c.type === "tool_use" && c.name === "Write" && c.input?.path?.includes("dictionary.ts")) {
      const s = c.input.contents;
      if (s.length > best.length) best = s;
    }
  }
}

if (!best) {
  console.error("No dictionary found");
  process.exit(1);
}

console.log("Length:", best.length);
fs.writeFileSync(require("path").join(__dirname, "recovered-dictionary.ts"), best, "utf8");