/**
 * Upload static `out/` to souq.mieraf-ksa.com document root via dedicated FTP.
 * Credentials: .env.souq.local (gitignored)
 */
import { Client } from "basic-ftp";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const envFile = path.join(root, ".env.souq.local");
const middlewareSrc = path.join(root, "src", "middleware.ts");
const middlewareBak = path.join(root, "src", "middleware.ts.hostinger-bak");
const parkOgFiles = [
  "src/app/opengraph-image.tsx",
  "src/app/twitter-image.tsx",
  "src/app/icon.tsx",
];

function loadEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i < 0) continue;
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    )
      val = val.slice(1, -1);
    out[t.slice(0, i).trim()] = val;
  }
  return out;
}

function parkForExport() {
  if (fs.existsSync(middlewareSrc)) fs.renameSync(middlewareSrc, middlewareBak);
  for (const rel of parkOgFiles) {
    const src = path.join(root, rel);
    const bak = `${src}.hostinger-bak`;
    if (fs.existsSync(src)) fs.renameSync(src, bak);
  }
}

function restoreAfterExport() {
  if (fs.existsSync(middlewareBak) && !fs.existsSync(middlewareSrc)) {
    fs.renameSync(middlewareBak, middlewareSrc);
  }
  for (const rel of parkOgFiles) {
    const src = path.join(root, rel);
    const bak = `${src}.hostinger-bak`;
    if (fs.existsSync(bak) && !fs.existsSync(src)) fs.renameSync(bak, src);
  }
}

function runBuild() {
  parkForExport();
  try {
    const r = spawnSync("npm", ["run", "build"], {
      cwd: root,
      stdio: "inherit",
      shell: process.platform === "win32",
      env: {
        ...process.env,
        HOSTINGER_DEPLOY: "1",
        NEXT_PUBLIC_SITE_URL: "https://souq.mieraf-ksa.com",
        NEXT_PUBLIC_PLATFORM_ORIGIN: "https://mieraf-ksa.com",
        NEXT_PUBLIC_ONBOARDING_PATH: "/store/register",
        NEXT_PUBLIC_MASTER_LOGIN_PATH: "/master/login",
        NEXT_PUBLIC_STORE_LOGIN_PATH: "/admin",
        NEXT_PUBLIC_LEAD_EMAIL: "master@unityteck.com",
        NEXT_PUBLIC_LIVE_STORE_FLOWERS: "https://giftshop-sa.com/",
        NEXT_PUBLIC_LIVE_STORE_COFFEE: "https://mieraf-ksa.com/",
        NEXT_PUBLIC_LIVE_STORE_AUTO: "https://tanjeedmakkah.com/",
      },
    });
    if (r.status !== 0) throw new Error(`build exited ${r.status}`);
  } finally {
    restoreAfterExport();
  }
}

async function connect(host, user, password) {
  /* Plain FTP: FTPS data sockets often fail on this Hostinger account. */
  const c = new Client(180000);
  c.ftp.verbose = false;
  await c.access({ host, user, password, secure: false });
  return c;
}

const rebuild = process.argv.includes("--rebuild");
if (!fs.existsSync(envFile)) {
  console.error("Missing .env.souq.local");
  process.exit(1);
}
const env = loadEnv(envFile);
const host = env.FTP_SOUQ_HOST;
const user = env.FTP_SOUQ_USER;
const password = env.FTP_SOUQ_PASSWORD;
if (!host || !user || !password) {
  console.error("FTP_SOUQ_* missing");
  process.exit(1);
}

if (rebuild || !fs.existsSync(path.join(outDir, "index.html"))) {
  console.log("Building static export…");
  runBuild();
}

const ht = path.join(outDir, ".htaccess");
if (!fs.existsSync(ht)) {
  fs.copyFileSync(path.join(root, "public", ".htaccess"), ht);
}

console.log(`FTP → ${host} as ${user} (docroot; password not logged)`);
const client = await connect(host, user, password);
console.log("PWD:", await client.pwd());
const before = await client.list();
console.log(
  "Before:",
  before.map((r) => r.name).join(", ") || "(empty)"
);
/* Zero-downtime: overwrite in place — never wipe docroot first
   (clearWorkingDir caused Cloudflare/empty-site error flash). */
console.log("Uploading (overwrite, no wipe)…");
await client.uploadFromDir(outDir);
const after = await client.list();
console.log(
  "After:",
  after.map((r) => `${r.isDirectory ? "DIR" : "FILE"} ${r.name}`).join("\n")
);
client.close();
console.log("\nLive: https://souq.mieraf-ksa.com/");
