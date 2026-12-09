import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { SUPERADMIN_COOKIE, verifySessionToken } from "@/lib/adminAuth";
import { isSameOriginSafe } from "@/lib/requestSecurity";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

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
        { ok: false, error: "Missing image file." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const ext = MIME_TO_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        { ok: false, error: "Unsupported image format (PNG, JPG, WebP, GIF, AVIF only)." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Image too large (max 5 MB)." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const filename = `img-${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

    try {
      await fs.mkdir(UPLOADS_DIR, { recursive: true });
      await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
      return NextResponse.json(
        {
          ok: true,
          url: `/api/uploads/${filename}`,
          persistedToDisk: true,
        },
        { headers: NO_STORE_HEADERS },
      );
    } catch {
      // Fallback for read-only filesystem: return data URL so client can still apply it
      const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
      return NextResponse.json(
        {
          ok: true,
          url: dataUrl,
          persistedToDisk: false,
        },
        { headers: NO_STORE_HEADERS },
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to process image upload." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }
}
