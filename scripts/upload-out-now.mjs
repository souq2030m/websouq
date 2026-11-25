import { Client } from "basic-ftp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const envFile = path.join(root, ".env.souq.local");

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
  /* Plain FTP is more reliable on this Hostinger account (FTPS data-socket TLS alerts). */
  const c = new Client(180000);
  c.ftp.verbose = false;
  await c.access({ host, user, password, secure: false });
  return c;
}

const sitemapPath = path.join(outDir, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  let xml = fs.readFileSync(sitemapPath, "utf8");
  xml = xml.replace(
    /https:\/\/souq\.mieraf-ksa\.com\/[a-z]+(?:\/[a-z]+)?(?=["<])/g,
    (url) => (url.endsWith("/") ? url : `${url}/`),
  );
  fs.writeFileSync(sitemapPath, xml);
}

const indexTxt = path.join(outDir, "index.txt");
if (!fs.existsSync(indexTxt)) fs.writeFileSync(indexTxt, "");

const ht = path.join(outDir, ".htaccess");
if (!fs.existsSync(ht)) {
  fs.copyFileSync(path.join(root, "public", ".htaccess"), ht);
}

const env = loadEnv(envFile);
const client = await connect(env.FTP_SOUQ_HOST, env.FTP_SOUQ_USER, env.FTP_SOUQ_PASSWORD);
console.log("PWD:", await client.pwd());
console.log("Uploading (overwrite, no wipe)…");
await client.uploadFromDir(outDir);
console.log(
  "After:",
  (await client.list()).map((r) => `${r.isDirectory ? "DIR" : "FILE"} ${r.name}`).join("\n"),
);
client.close();
console.log("\nLive: https://souq.mieraf-ksa.com/");
