/**
 * Deploy parent D:\sueman Vite SPA (NEW skyline design) → Hostinger /souq
 * Purges leftover Next.js export dirs so SPA rewrite wins.
 */
import { Client } from "basic-ftp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const souqwebRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const viteRoot = path.resolve(souqwebRoot, "..");
const distDir = path.join(viteRoot, "dist");
const REMOTE = "/souq";
const platformEnv = path.resolve(
  viteRoot,
  "unityteck-_-multi-store-e-commerce-saas/unityteck-_-multi-store-e-commerce-saas/.env"
);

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
    ) {
      val = val.slice(1, -1);
    }
    out[t.slice(0, i).trim()] = val;
  }
  return out;
}

async function connect(host, user, password) {
  try {
    const c = new Client(300000);
    c.ftp.verbose = false;
    await c.access({
      host,
      user,
      password,
      secure: true,
      secureOptions: { rejectUnauthorized: false },
    });
    return c;
  } catch (e) {
    console.log(`FTPS failed (${e.message}), trying plain FTP`);
    const c = new Client(300000);
    c.ftp.verbose = false;
    await c.access({ host, user, password, secure: false });
    return c;
  }
}

async function purgeOldNext(client) {
  const killDirs = ["ar", "en", "_next", "404", "images", "logos"];
  const killFiles = [
    "404.html",
    "default.php",
    "index.txt",
    "llms.txt",
    "robots.txt",
    "sitemap.xml",
    "favicon.svg",
  ];
  for (const d of killDirs) {
    try {
      await client.removeDir(d);
      console.log("Removed DIR", d);
    } catch (e) {
      console.log("Skip DIR", d, "-", e.message);
    }
  }
  for (const f of killFiles) {
    try {
      await client.remove(f);
      console.log("Removed FILE", f);
    } catch (e) {
      console.log("Skip FILE", f, "-", e.message);
    }
  }
}

if (!fs.existsSync(path.join(distDir, "index.html"))) {
  throw new Error(`Missing ${distDir}/index.html — build parent Vite app first`);
}
if (!fs.existsSync(path.join(distDir, ".htaccess"))) {
  throw new Error("Missing dist/.htaccess");
}

const env = loadEnv(platformEnv);
const host = env.FTP_CENTRAL_HOST;
const user = env.FTP_CENTRAL_USER;
const password = env.FTP_CENTRAL_PASSWORD;
if (!host || !user || !password) throw new Error("FTP_CENTRAL_* missing");

console.log(`FTP → ${host} as ${user} → ${REMOTE}`);
console.log(`Source: ${distDir}`);
const client = await connect(host, user, password);
console.log("PWD:", await client.pwd());
await client.ensureDir(REMOTE);
console.log("In:", await client.pwd());

const before = await client.list();
console.log("Before:", before.map((x) => x.name).join(", "));

console.log("Purging old Next.js leftovers…");
await purgeOldNext(client);

console.log("Uploading NEW Vite dist…");
await client.uploadFromDir(distDir);

const after = await client.list();
console.log(
  "After:\n" + after.map((r) => `${r.isDirectory ? "DIR" : "FILE"} ${r.name}`).join("\n")
);
client.close();
console.log("\nLive: https://souq.mieraf-ksa.com/");
