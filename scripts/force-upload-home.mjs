import { Client } from "basic-ftp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.resolve(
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

const files = [
  ["out/ar/index.html", "/souq/ar/index.html"],
  ["out/en/index.html", "/souq/en/index.html"],
  ["out/index.html", "/souq/index.html"],
];

async function main() {
  for (const [f] of files) {
    const full = path.join(root, f);
    if (!fs.existsSync(full)) {
      console.log("missing", f);
      continue;
    }
    const html = fs.readFileSync(full, "utf8");
    console.log(f, "trust-strip=", html.includes("trust-strip"));
  }

  const env = loadEnv(envPath);
  const client = new Client(180000);
  try {
    await client.access({
      host: env.FTP_CENTRAL_HOST,
      user: env.FTP_CENTRAL_USER,
      password: env.FTP_CENTRAL_PASSWORD,
      secure: true,
      secureOptions: { rejectUnauthorized: false },
    });
  } catch {
    await client.access({
      host: env.FTP_CENTRAL_HOST,
      user: env.FTP_CENTRAL_USER,
      password: env.FTP_CENTRAL_PASSWORD,
      secure: false,
    });
  }

  console.log("PWD", await client.pwd());
  for (const [local, remote] of files) {
    const full = path.join(root, local);
    if (!fs.existsSync(full)) continue;
    await client.uploadFrom(full, remote);
    console.log("uploaded", remote);
  }
  client.close();
  console.log("done");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
