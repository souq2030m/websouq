import fs from "fs";
import fsPromises from "fs/promises";
import os from "os";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { Readable } from "stream";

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

async function resolveUploadPath(filename: string): Promise<string | null> {
  for (const dir of [PRIMARY_UPLOADS_DIR, FALLBACK_UPLOADS_DIR]) {
    const full = path.join(dir, filename);
    try {
      const st = await fsPromises.stat(full);
      if (st.isFile()) return full;
    } catch {
      // try next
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

  const filePath = await resolveUploadPath(filename);
  if (!filePath) {
    return new NextResponse("Not found", { status: 404 });
  }

  const stat = await fsPromises.stat(filePath);
  const totalSize = stat.size;
  const rangeHeader = req.headers.get("range");
  const commonHeaders = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  // Stream Range chunks without loading the whole file into RAM (fast video seek/start)
  if (rangeHeader && contentType.startsWith("video/")) {
    const match = rangeHeader.match(/bytes=(\d*)-(\d*)/);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const requestedEnd = match[2] ? parseInt(match[2], 10) : NaN;
      // Cap first chunk so playback can start quickly (~1MB)
      const maxChunk = 1024 * 1024;
      const end = Number.isFinite(requestedEnd)
        ? Math.min(requestedEnd, totalSize - 1)
        : Math.min(start + maxChunk - 1, totalSize - 1);

      if (start <= end && start < totalSize) {
        const nodeStream = fs.createReadStream(filePath, { start, end });
        const webStream = Readable.toWeb(nodeStream) as ReadableStream;
        return new NextResponse(webStream, {
          status: 206,
          headers: {
            ...commonHeaders,
            "Content-Range": `bytes ${start}-${end}/${totalSize}`,
            "Content-Length": String(end - start + 1),
          },
        });
      }
    }
  }

  // Small non-range / image responses — stream full file
  const nodeStream = fs.createReadStream(filePath);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream;
  return new NextResponse(webStream, {
    status: 200,
    headers: {
      ...commonHeaders,
      "Content-Length": String(totalSize),
    },
  });
}
