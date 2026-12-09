import fs from "fs/promises";
import os from "os";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIMARY_UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const FALLBACK_UPLOADS_DIR = path.join(os.tmpdir(), "souq-point-uploads");

const EXT_TO_MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
};

async function readUploadFile(filename: string): Promise<Buffer | null> {
  for (const dir of [PRIMARY_UPLOADS_DIR, FALLBACK_UPLOADS_DIR]) {
    try {
      return await fs.readFile(path.join(dir, filename));
    } catch {
      // try next directory
    }
  }
  return null;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  if (!filename || !/^[a-zA-Z0-9._-]+$/.test(filename) || filename.includes("..")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = EXT_TO_MIME[ext];
  if (!contentType) {
    return new NextResponse("Unsupported file type", { status: 400 });
  }

  const fileBuffer = await readUploadFile(filename);
  if (!fileBuffer) {
    return new NextResponse("Not found", { status: 404 });
  }

  const totalSize = fileBuffer.length;
  const rangeHeader = req.headers.get("range");

  // Support HTTP 206 Partial Content Range requests for smooth MP4/WebM video playback
  if (rangeHeader && contentType.startsWith("video/")) {
    const match = rangeHeader.match(/bytes=(\d*)-(\d*)/);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), totalSize - 1) : totalSize - 1;
      if (start <= end && start < totalSize) {
        const chunk = fileBuffer.subarray(start, end + 1);
        return new NextResponse(new Uint8Array(chunk), {
          status: 206,
          headers: {
            "Content-Type": contentType,
            "Content-Range": `bytes ${start}-${end}/${totalSize}`,
            "Accept-Ranges": "bytes",
            "Content-Length": String(chunk.length),
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
    }
  }

  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Content-Length": String(totalSize),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
