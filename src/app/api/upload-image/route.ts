import { uploadRoute } from "@/lib/serverStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = uploadRoute({
  prefix: "img",
  maxMb: 5,
  types: {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "image/avif": ".avif",
  },
  typeError: "Unsupported image format (PNG, JPG, WebP, GIF, AVIF only).",
  sizeError: "Image too large (max 5 MB).",
  inlineFallback: true,
});
