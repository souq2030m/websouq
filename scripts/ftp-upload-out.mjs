/**
 * Upload existing out/ to Hostinger /souq (no rebuild).
 */
import { Client } from "basic-ftp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "out");
const platformEnv = path.resolve(
  root,
  "../unityteck-_-multi-store-e-commerce-saas/unityteck-_-multi-store-e-commerce-saas/.env",
);

function loadEnv(file) {
  const out = {};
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
  if (!fs.existsSync(outDir)) throw new Error("Missing out/");
  const env = loadEnv(platformEnv);
  const { FTP_CENTRAL_HOST: host, FTP_CENTRAL_USER: user, FTP_CENTRAL_PASSWORD: password } = env;
  if (!host || !user || !password) throw new Error("FTP_CENTRAL_* missing");

  // Drop Next RSC payload .txt files that sometimes race on Windows FTP
  for (const entry of fs.readdirSync(outDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const full = path.join(entry.parentPath || entry.path || outDir, entry.name);
    if (entry.name.endsWith(".txt") && entry.name.startsWith("index")) {
      try {
        fs.unlinkSync(full);
      } catch {
        /* ignore */
      }
    }
  }

  console.log(`FTP → ${host} /souq`);
  const client = await connect(host, user, password);
  console.log("PWD:", await client.pwd());
  await client.ensureDir("/souq");
  await client.uploadFromDir(outDir);
  client.close();
  console.log("\nDeployed static site to /souq");
  console.log("Live: https://souq.mieraf-ksa.com/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
