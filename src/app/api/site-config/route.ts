import fs from "fs/promises";
import path from "path";
import { NextRequest } from "next/server";
import { DATA_DIR, fail, json, requireAdmin } from "@/lib/serverStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONFIG_FILE = path.join(DATA_DIR, "site-config.json");

// In-memory cache fallback if filesystem is temporarily unavailable
const globalStore = globalThis as unknown as {
  __souqSiteConfigJson?: string | null;
};

async function readSavedConfig(): Promise<Record<string, unknown> | null> {
  try {
    const raw = await fs.readFile(CONFIG_FILE, "utf8");
    if (!raw.trim()) return null;
    globalStore.__souqSiteConfigJson = raw;
    return JSON.parse(raw);
  } catch {
    return globalStore.__souqSiteConfigJson ? JSON.parse(globalStore.__souqSiteConfigJson) : null;
  }
}

export async function GET() {
  return json({ ok: true, config: await readSavedConfig() });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  try {
    const rawText = await req.text();
    // Allow up to 12 MB payload (for configs + optional base64 fallback images)
    if (rawText.length > 12_000_000) return fail("Configuration payload too large.", 413);

    const body = JSON.parse(rawText) as { config?: unknown };
    if (!body || typeof body.config !== "object" || body.config === null) {
      return fail("Invalid configuration payload.", 400);
    }

    const serialized = JSON.stringify(body.config);
    globalStore.__souqSiteConfigJson = serialized;

    let persistedToDisk = false;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(`${CONFIG_FILE}.tmp`, serialized, "utf8");
      await fs.rename(`${CONFIG_FILE}.tmp`, CONFIG_FILE);
      persistedToDisk = true;
    } catch {
      // Read-only FS fallback (e.g. serverless) — still cached in memory
    }
    return json({ ok: true, persistedToDisk });
  } catch {
    return fail("Invalid JSON body.", 400);
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  globalStore.__souqSiteConfigJson = null;
  await fs.unlink(CONFIG_FILE).catch(() => undefined);
  return json({ ok: true });
}
