const fs = require("fs");
const file =
  "C:/Users/saad/.cursor/projects/d-sueman-SOUQWEB/agent-transcripts/76558d5c-cc6d-485f-b963-152d51f4ba93/76558d5c-cc6d-485f-b963-152d51f4ba93.jsonl";
for (const line of fs.readFileSync(file, "utf8").split(/\n/).filter(Boolean)) {
  const o = JSON.parse(line);
  for (const c of o.message?.content || []) {
    if (c.name === "StrReplace" && c.input?.path?.includes("dictionary.ts")) {
      console.log("--- EN new_string ---\n");
      console.log(c.input.new_string);
      console.log("\n--- AR new_string in second replace? ---\n");
    }
  }
}