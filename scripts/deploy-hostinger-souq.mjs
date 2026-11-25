/**
 * Build + FTP deploy Souq marketing site to Central Hostinger → public_html/souq
 * Target URL after hPanel subdomain: https://souq.mieraf-ksa.com/
 *
 * Loads FTP_CENTRAL_* from Unityteck platform .env (never pass secrets on CLI).
 */
import { Client } from "basic-ftp";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "out");
const middlewareSrc = path.join(root, "src", "middleware.ts");
const middlewareBak = path.join(root, "src", "middleware.ts.hostinger-bak");
/** ImageResponse + Arabic glyphs break `output: export` prerender — park for Hostinger build. */
const parkOgFiles = [
  "src/app/opengraph-image.tsx",
  "src/app/twitter-image.tsx",
  "src/app/icon.tsx",
];
const platformEnv = path.resolve(
  root,
  "../unityteck-_-multi-store-e-commerce-saas/unityteck-_-multi-store-e-commerce-saas/.env"
);

const REMOTE_DIR = "/souq";
const SITE_URL = "https://souq.mieraf-ksa.com";

function loadEnv(file) {
  const out = {};
  if (!fs.existsSync(file)) throw new Error(`Missing env file: ${file}`);
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i < 0) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

function run(cmd, args, envExtra = {}) {
  console.log(`\n> ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, ...envExtra },
  });
  if (r.status !== 0) {
    throw new Error(`${cmd} exited ${r.status}`);
  }
}

function parkForExport() {
  if (fs.existsSync(middlewareSrc)) {
    fs.renameSync(middlewareSrc, middlewareBak);
    console.log("Parked src/middleware.ts (static export)");
  }
  for (const rel of parkOgFiles) {
    const src = path.join(root, rel);
    const bak = `${src}.hostinger-bak`;
    if (fs.existsSync(src)) {
      fs.renameSync(src, bak);
      console.log(`Parked ${rel}`);
    }
  }
}

/** Next 15 + output:export can require these manifests even with middleware parked. */
function seedExportManifests() {
  const serverDir = path.join(root, ".next", "server");
  fs.mkdirSync(serverDir, { recursive: true });
  const middlewareManifest = {
    version: 3,
    middleware: {},
    sortedMiddleware: [],
    functions: {},
  };
  fs.writeFileSync(
    path.join(serverDir, "middleware-manifest.json"),
    JSON.stringify(middlewareManifest)
  );
  const pagesManifestPath = path.join(serverDir, "pages-manifest.json");
  if (!fs.existsSync(pagesManifestPath)) {
    fs.writeFileSync(pagesManifestPath, "{}");
  }
  console.log("Seeded .next/server export manifests");
}

function restoreAfterExport() {
  if (fs.existsSync(middlewareBak) && !fs.existsSync(middlewareSrc)) {
    fs.renameSync(middlewareBak, middlewareSrc);
    console.log("Restored src/middleware.ts");
  }
  for (const rel of parkOgFiles) {
    const src = path.join(root, rel);
    const bak = `${src}.hostinger-bak`;
    if (fs.existsSync(bak) && !fs.existsSync(src)) {
      fs.renameSync(bak, src);
      console.log(`Restored ${rel}`);
    }
  }
}

async function connect(host, user, password) {
  const base = { host, user, password };
  try {
    const client = new Client(180000);
    client.ftp.verbose = false;
    await client.access({
      ...base,
      secure: true,
      secureOptions: { rejectUnauthorized: false },
    });
    return client;
  } catch (e) {
    console.log(`FTPS failed (${e.message}), trying plain FTP`);
    const plain = new Client(180000);
    plain.ftp.verbose = false;
    await plain.access({ ...base, secure: false });
    return plain;
  }
}

async function main() {
  const env = loadEnv(platformEnv);
  const host = env.FTP_CENTRAL_HOST;
  const user = env.FTP_CENTRAL_USER;
  const password = env.FTP_CENTRAL_PASSWORD;
  if (!host || !user || !password) {
    throw new Error("FTP_CENTRAL_* missing in platform .env");
  }

  // Clean stale .next so parked-middleware builds don't reuse bad manifests
  const nextDir = path.join(root, ".next");
  if (fs.existsSync(nextDir)) {
    fs.rmSync(nextDir, { recursive: true, force: true });
    console.log("Cleared .next");
  }

  parkForExport();
  seedExportManifests();
  try {
    run("npm", ["run", "build"], {
      HOSTINGER_DEPLOY: "1",
      NEXT_PUBLIC_SITE_URL: SITE_URL,
      NEXT_PUBLIC_PLATFORM_ORIGIN:
        process.env.NEXT_PUBLIC_PLATFORM_ORIGIN || "https://mieraf-ksa.com",
      NEXT_PUBLIC_ONBOARDING_PATH: "/store/register",
      NEXT_PUBLIC_MASTER_LOGIN_PATH: "/master/login",
      NEXT_PUBLIC_STORE_LOGIN_PATH: "/admin",
      NEXT_PUBLIC_LEAD_EMAIL:
        process.env.NEXT_PUBLIC_LEAD_EMAIL || "master@unityteck.com",
      NEXT_PUBLIC_LIVE_STORE_FLOWERS: "https://giftshop-sa.com/",
      NEXT_PUBLIC_LIVE_STORE_COFFEE: "https://mieraf-ksa.com/",
      NEXT_PUBLIC_LIVE_STORE_AUTO: "https://tanjeedmakkah.com/",
    });
  } finally {
    restoreAfterExport();
  }

  if (!fs.existsSync(outDir)) {
    throw new Error("Build did not produce out/");
  }

  // Ensure .htaccess is in out (copied from public/ by Next, but assert)
  const ht = path.join(outDir, ".htaccess");
  if (!fs.existsSync(ht)) {
    fs.copyFileSync(path.join(root, "public", ".htaccess"), ht);
  }

  console.log(`\nFTP → ${host} ${REMOTE_DIR}`);
  const client = await connect(host, user, password);
  console.log("PWD:", await client.pwd());
  await client.ensureDir(REMOTE_DIR);
  /* Overwrite in place — never wipe first (avoids Cloudflare empty-site flash). */
  await client.uploadFromDir(outDir);
  client.close();

  console.log(`\nDeployed static site to ${REMOTE_DIR}`);
  console.log(`Files live at: https://mieraf-ksa.com/souq/ (folder path)`);
  console.log(`Subdomain target: ${SITE_URL}/`);
  console.log(
    "\nREQUIRED in Hostinger hPanel → Domains → Subdomains:\n  Create: souq.mieraf-ksa.com\n  Document root: public_html/souq\n"
  );
}

main().catch((err) => {
  restoreAfterExport();
  console.error(err);
  process.exit(1);
});
