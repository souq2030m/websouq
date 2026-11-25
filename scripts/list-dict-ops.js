const fs = require("fs");
const path = require("path");

const root = "C:/Users/saad/.cursor/projects/d-sueman-SOUQWEB/agent-transcripts";

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".jsonl")) out.push(p);
  }
}

const files = [];
walk(root, files);

for (const file of files) {
  let lineNo = 0;
  for (const line of fs.readFileSync(file, "utf8").split(/\n/).filter(Boolean)) {
    lineNo++;
    let o;
    try {
      o = JSON.parse(line);
    } catch {
      continue;
    }
    const items = o.message?.content;
    if (!Array.isArray(items)) continue;
    for (const c of items) {
      if (c.type !== "tool_use") continue;
      const p = c.input?.path || "";
      if (!p.includes("dictionary.ts")) continue;
      if (c.name === "Write") {
        const s = c.input.contents;
        const keyCount = (s.match(/^\s+[a-zA-Z][a-zA-Z0-9_]*:/gm) || []).length;
        console.log("WRITE", keyCount, s.length, path.basename(file), lineNo);
        if (s.includes("featEyebrow")) console.log("  has featEyebrow");
        if (s.includes("bentoEyebrow")) console.log("  has bentoEyebrow");
      }
      if (c.name === "StrReplace") {
        console.log("REPLACE", path.basename(file), lineNo, c.input.new_string?.slice(0, 40));
      }
    }
  }
}