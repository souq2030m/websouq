import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { SUPERADMIN_COOKIE, verifySessionToken } from "@/lib/adminAuth";
import { isSameOriginSafe } from "@/lib/requestSecurity";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "site-config.json");

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
};

// In-memory cache fallback if filesystem is temporarily unavailable
const globalStore = globalThis as unknown as {
  __souqSiteConfigJson?: string | null;
};

async function readSavedConfig(): Promise<Record<string, unknown> | null> {
  try {
    const raw = await fs.readFile(CONFIG_FILE, "utf8");
    if (!raw.trim()) return null;
    globalStore.__souqSiteConfigJson = raw;
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    if (globalStore.__souqSiteConfigJson) {
      try {
        return JSON.parse(globalStore.__souqSiteConfigJson) as Record<string, unknown>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function GET() {
  const config = await readSavedConfig();
  return NextResponse.json(
    { ok: true, config },
    { headers: NO_STORE_HEADERS },
  );
}

export async function POST(req: NextRequest) {
  if (!isSameOriginSafe(req)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden cross-origin request." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SUPERADMIN_COOKIE)?.value;
  const auth = verifySessionToken(token);
  if (!auth.valid) {
    return NextResponse.json(
      { ok: false, error: "SuperAdmin authentication required." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const rawText = await req.text();
    // Allow up to 12 MB payload (for configs + optional base64 fallback images)
    if (rawText.length > 12_000_000) {
      return NextResponse.json(
        { ok: false, error: "Configuration payload too large." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const body = JSON.parse(rawText) as { config?: unknown };
    if (!body || typeof body.config !== "object" || body.config === null) {
      return NextResponse.json(
        { ok: false, error: "Invalid configuration payload." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const serialized = JSON.stringify(body.config);
    globalStore.__souqSiteConfigJson = serialized;

    let persistedToDisk = false;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const tmpFile = `${CONFIG_FILE}.tmp`;
      await fs.writeFile(tmpFile, serialized, "utf8");
      await fs.rename(tmpFile, CONFIG_FILE);
      persistedToDisk = true;
    } catch {
      // Read-only FS fallback (e.g. serverless) — still cached in memory
      persistedToDisk = false;
    }

    return NextResponse.json(
      { ok: true, persistedToDisk },
      { headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginSafe(req)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden cross-origin request." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SUPERADMIN_COOKIE)?.value;
  const auth = verifySessionToken(token);
  if (!auth.valid) {
    return NextResponse.json(
      { ok: false, error: "SuperAdmin authentication required." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  globalStore.__souqSiteConfigJson = null;
  try {
    await fs.unlink(CONFIG_FILE);
  } catch {
    // ignore if file doesn't exist
  }

  return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
}
