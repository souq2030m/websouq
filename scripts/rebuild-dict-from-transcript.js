const fs = require("fs");
const path = require("path");

const root = "C:/Users/saad/.cursor/projects/d-sueman-SOUQWEB/agent-transcripts";
const dictTarget = "D:\\sueman\\SOUQWEB\\src\\i18n\\dictionary.ts";

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".jsonl")) out.push(p);
  }
}

let content = fs.readFileSync(path.join(__dirname, "recovered-dictionary.ts"), "utf8");
const ops = [];

for (const file of []) walk(root, []);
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
      if (c.name === "Write" && c.input?.path?.includes("dictionary.ts")) {
        ops.push({ kind: "write", len: c.input.contents.length, content: c.input.contents, file, lineNo });
      }
      if (c.name === "StrReplace" && c.input?.path?.includes("dictionary.ts")) {
        ops.push({
          kind: "replace",
          old: c.input.old_string,
          neu: c.input.new_string,
          file,
          lineNo,
        });
      }
    }
  }
}

ops.sort((a, b) => {
  if (a.file !== b.file) return a.file.localeCompare(b.file);
  return a.lineNo - b.lineNo;
});

// chronological by file order isn't perfect — sort by global order using file mtime + line
const ordered = [];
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
      if (c.name === "Write" && c.input?.path?.includes("dictionary.ts")) {
        ordered.push({ kind: "write", content: c.input.contents, file, lineNo });
      }
      if (c.name === "StrReplace" && c.input?.path?.includes("dictionary.ts")) {
        ordered.push({
          kind: "replace",
          old: c.input.old_string,
          neu: c.input.new_string,
          file,
          lineNo,
        });
      }
    }
  }
}

for (const op of ordered) {
  if (op.kind === "write") {
    content = op.content;
    console.log("WRITE", op.file, op.lineNo, content.length);
  } else {
    if (!content.includes(op.old)) {
      console.warn("MISSING OLD", op.file, op.lineNo, op.old.slice(0, 60));
      continue;
    }
    content = content.replace(op.old, op.neu);
    console.log("REPLACE", op.file, op.lineNo);
  }
}

fs.writeFileSync(path.join(__dirname, "rebuilt-dictionary.ts"), content, "utf8");
console.log("Final length:", content.length);