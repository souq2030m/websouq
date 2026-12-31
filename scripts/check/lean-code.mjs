// Checks newly added files against .cursor/rules/lean-code.mdc.
// Usage: npm run check:lean [-- <base-ref>]   (default: uncommitted changes vs HEAD)
import { execSync } from "node:child_process";
import fs from "node:fs";

const base = process.argv[2] || "HEAD";
const git = (cmd) => execSync(`git ${cmd}`, { maxBuffer: 1e8 }).toString();
const list = (cmd) => git(cmd).split("\0").filter(Boolean);
const added = [...list(`diff --name-only --diff-filter=A -z ${base}`), ...list("ls-files -o --exclude-standard -z")]
  .filter((f) => fs.existsSync(f));

const problems = [];
for (const f of added) {
  const name = f.split("/").pop();
  const flag = (msg) => problems.push(`${f}: ${msg}`);
  if (!f.includes("/")) flag("new file in repo root");
  if (/^(_tmp|_probe|tmp[_-])|\.(log|bak|orig)$/i.test(name)) flag("temp file, use .tmp/");
  if (/([-_.](v\d+|final|copy|backup)|Copy)\.\w+$/.test(name)) flag("looks like a parallel version");
  if (/^scripts\/[^/]+$/.test(f)) flag("put scripts in scripts/<area>/");
  if (/^src\/components\/[^/]+$/.test(f)) flag("put components in src/components/<area>/");
  if (f.startsWith("public/assets/")) flag("/assets is reserved for Master Admin");
  if (/\.(png|jpe?g|webp|gif|avif)$/i.test(f)) {
    if (!/^public\/(images|logos)\//.test(f)) flag("put images in public/images/ or public/logos/");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*\.webp$/.test(name)) flag("use a lowercase-kebab .webp file");
    if (fs.statSync(f).size > 300 * 1024) flag("image over 300 KB");
  }
  if (/\.(tsx?|mjs|js|css)$/.test(f)) {
    const text = fs.readFileSync(f, "utf8");
    if (text.split("\n").length > 400) flag("over 400 lines");
    if (f.startsWith("src/") && /^\s*(console\.(log|debug)|debugger)\b/m.test(text)) flag("debug log");
  }
}

console.log(`Lines: ${git(`diff --shortstat ${base} -- . ":(exclude)package-lock.json"`).trim() || "no tracked changes"}`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Lean check passed.");
