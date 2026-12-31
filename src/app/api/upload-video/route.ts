import { uploadRoute } from "@/lib/serverStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = uploadRoute({
  prefix: "vid",
  maxMb: 25,
  types: {
    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "video/quicktime": ".mov",
    "video/x-m4v": ".m4v",
  },
  typeError: "Unsupported video format (MP4, WebM, MOV only).",
  sizeError: "Video too large (max 25 MB). Use YouTube or Google Drive link for larger videos.",
  byExtension: true,
});
