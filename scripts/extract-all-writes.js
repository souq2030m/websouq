const fs = require("fs");
const path = require("path");

const file =
  "C:/Users/saad/.cursor/projects/d-sueman-SOUQWEB/agent-transcripts/a9ce3231-d287-48cc-bcb9-d48407a0c175/a9ce3231-d287-48cc-bcb9-d48407a0c175.jsonl";

let n = 0;
for (const line of fs.readFileSync(file, "utf8").split(/\n/).filter(Boolean)) {
  const o = JSON.parse(line);
  for (const c of o.message?.content || []) {
    if (c.type === "tool_use" && c.name === "Write" && c.input?.path?.includes("dictionary.ts")) {
      n++;
      fs.writeFileSync(path.join(__dirname, `dict-write-${n}.ts`), c.input.contents, "utf8");
      console.log(n, c.input.contents.length);
    }
  }
}