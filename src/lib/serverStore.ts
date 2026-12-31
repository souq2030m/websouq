import crypto from "crypto";
import fs from "fs/promises";
import os from "os";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { isSameOriginSafe } from "@/lib/requestSecurity";

/** Set SITE_DATA_DIR outside the app folder so saved content survives redeploys. */
export const DATA_DIR = process.env.SITE_DATA_DIR?.trim() || path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
export const UPLOAD_DIRS = [UPLOADS_DIR, path.join(os.tmpdir(), "souq-point-uploads")];

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
};

export function json(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export const fail = (error: string, status: number) => json({ ok: false, error }, status);

/** Returns an error response unless this is a same-origin SuperAdmin request. */
export async function requireAdmin(req: NextRequest) {
  if (!isSameOriginSafe(req)) return fail("Forbidden cross-origin request.", 403);
  if (!(await getAdminSession()).valid) return fail("SuperAdmin authentication required.", 401);
  return null;
}

type UploadKind = {
  prefix: string;
  maxMb: number;
  types: Record<string, string>;
  typeError: string;
  sizeError: string;
  byExtension?: boolean;
  inlineFallback?: boolean;
};

export function uploadRoute(kind: UploadKind) {
  return async function POST(req: NextRequest) {
    const denied = await requireAdmin(req);
    if (denied) return denied;

    try {
      const file = (await req.formData()).get("file");
      if (!(file instanceof File)) return fail("Missing file.", 400);

      const nameExt = path.extname(file.name || "").toLowerCase();
      const ext =
        kind.types[file.type] ||
        (kind.byExtension && Object.values(kind.types).includes(nameExt) ? nameExt : "");
      if (!ext) return fail(kind.typeError, 400);
      if (file.size > kind.maxMb * 1024 * 1024) return fail(kind.sizeError, 413);

      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = `${kind.prefix}-${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
      const url = `/api/uploads/${filename}`;

      for (const dir of kind.inlineFallback ? [UPLOADS_DIR] : UPLOAD_DIRS) {
        try {
          await fs.mkdir(dir, { recursive: true });
          await fs.writeFile(path.join(dir, filename), buffer);
          return json({ ok: true, url, persistedToDisk: dir === UPLOADS_DIR });
        } catch {
          // Read-only filesystem: try the next location.
        }
      }
      if (!kind.inlineFallback) return fail("Failed to store upload.", 500);
      return json({ ok: true, url: `data:${file.type};base64,${buffer.toString("base64")}`, persistedToDisk: false });
    } catch {
      return fail("Failed to process upload.", 400);
    }
  };
}
