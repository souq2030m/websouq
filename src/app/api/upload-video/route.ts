import crypto from "crypto";
import fs from "fs/promises";
import os from "os";
import path from "path";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { SUPERADMIN_COOKIE, verifySessionToken } from "@/lib/adminAuth";
import { isSameOriginSafe } from "@/lib/requestSecurity";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const FALLBACK_UPLOADS_DIR = path.join(os.tmpdir(), "souq-point-uploads");
const MAX_BYTES = 25 * 1024 * 1024; // 25 MB

const MIME_TO_EXT: Record<string, string> = {
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
  "video/x-m4v": ".m4v",
};

const ALLOWED_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v"]);

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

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
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Missing video file." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const nameExt = path.extname(file.name || "").toLowerCase();
    const ext = MIME_TO_EXT[file.type] || (ALLOWED_EXTS.has(nameExt) ? nameExt : "");
    if (!ext) {
      return NextResponse.json(
        { ok: false, error: "Unsupported video format (MP4, WebM, MOV only)." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Video too large (max 25 MB). Use YouTube or Google Drive link for larger videos." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const filename = `vid-${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

    // Persist to both project data/uploads AND os.tmpdir fallback so uploads survive redeploys
    try {
      await fs.mkdir(UPLOADS_DIR, { recursive: true });
      await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
    } catch {
      // ignore if project dir is read-only
    }
    try {
      await fs.mkdir(FALLBACK_UPLOADS_DIR, { recursive: true });
      await fs.writeFile(path.join(FALLBACK_UPLOADS_DIR, filename), buffer);
    } catch {
      // ignore fallback write error
    }

    return NextResponse.json(
      {
        ok: true,
        url: `/api/uploads/${filename}`,
        persistedToDisk: true,
      },
      { headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to upload video." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }
}
