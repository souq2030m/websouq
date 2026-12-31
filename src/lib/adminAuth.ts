import crypto from "crypto";
import { cookies } from "next/headers";

export const SUPERADMIN_COOKIE = "souq_sa_session";

const DEFAULT_SUPERADMIN_EMAIL = "p4pakistan098@gmail.com";

// Per-process cryptographic fallback key (zero hardcoded secret literals in source)
const globalForAuth = globalThis as unknown as {
  __souqEphemeralHmacKey?: string;
  __souqRateLimits?: Map<string, { count: number; resetAt: number }>;
  __souqConsumedChallenges?: Map<string, number>;
};

export function getSuperAdminEmail(): string {
  return (process.env.SUPERADMIN_EMAIL || DEFAULT_SUPERADMIN_EMAIL).trim().toLowerCase();
}

export function getSecret(): string {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16 && !configured.startsWith("replace-with")) return configured;
  if (!globalForAuth.__souqEphemeralHmacKey) {
    globalForAuth.__souqEphemeralHmacKey = crypto.randomBytes(32).toString("hex");
  }
  return globalForAuth.__souqEphemeralHmacKey;
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Sliding-window in-memory rate limiter for SuperAdmin OTP & login endpoints.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
): { allowed: boolean; retryAfterSec: number } {
  if (!globalForAuth.__souqRateLimits) {
    globalForAuth.__souqRateLimits = new Map();
  }
  const store = globalForAuth.__souqRateLimits;
  const now = Date.now();

  // Opportunistic cleanup so memory stays bounded
  if (store.size > 500) {
    for (const [k, v] of store.entries()) {
      if (v.resetAt <= now) store.delete(k);
    }
  }

  const entry = store.get(key);
  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function createSessionToken(email: string): string {
  const payload = {
    email: email.trim().toLowerCase(),
    role: "superadmin",
    jti: crypto.randomBytes(12).toString("hex"),
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const b64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = signPayload(b64);
  return `${b64}.${sig}`;
}

function verifySessionToken(
  token: string | undefined,
): { valid: boolean; email?: string } {
  if (!token || !token.includes(".")) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [b64, sig] = parts;
  if (!b64 || !sig) return { valid: false };
  const expected = signPayload(b64);
  if (!safeEqual(sig, expected)) return { valid: false };
  try {
    const parsed = JSON.parse(Buffer.from(b64, "base64url").toString("utf8")) as {
      email?: string;
      role?: string;
      exp?: number;
    };
    if (
      parsed.role !== "superadmin" ||
      !parsed.email ||
      parsed.email !== getSuperAdminEmail() ||
      !parsed.exp ||
      parsed.exp < Date.now()
    ) {
      return { valid: false };
    }
    return { valid: true, email: parsed.email };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession() {
  return verifySessionToken((await cookies()).get(SUPERADMIN_COOKIE)?.value);
}

export function generateOtpCode(): string {
  return String(crypto.randomInt(100000, 999999));
}

export function createOtpChallenge(email: string, otp: string): string {
  const jti = crypto.randomBytes(16).toString("hex");
  const otpHash = crypto
    .createHmac("sha256", getSecret())
    .update(`${jti}:${email.toLowerCase()}:${otp}`)
    .digest("hex");
  const payload = {
    jti,
    email: email.toLowerCase(),
    otpHash,
    exp: Date.now() + 5 * 60 * 1000,
  };
  const b64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = signPayload(b64);
  return `${b64}.${sig}`;
}

/**
 * Verifies AND permanently consumes a one-time OTP challenge (prevents replay attacks).
 */
export function verifyOtpChallenge(
  challenge: string,
  email: string,
  otp: string,
): boolean {
  if (!challenge || !challenge.includes(".")) return false;
  if (!/^\d{6}$/.test(otp.trim())) return false;
  const parts = challenge.split(".");
  if (parts.length !== 2) return false;
  const [b64, sig] = parts;
  if (!b64 || !sig) return false;
  if (!safeEqual(sig, signPayload(b64))) return false;

  try {
    const parsed = JSON.parse(Buffer.from(b64, "base64url").toString("utf8")) as {
      jti?: string;
      email?: string;
      otpHash?: string;
      exp?: number;
    };
    const now = Date.now();
    if (!parsed.jti || !parsed.exp || parsed.exp < now) return false;
    if (parsed.email !== email.trim().toLowerCase()) return false;

    // Replay check
    if (!globalForAuth.__souqConsumedChallenges) {
      globalForAuth.__souqConsumedChallenges = new Map();
    }
    const consumed = globalForAuth.__souqConsumedChallenges;
    if (consumed.size > 500) {
      for (const [k, expAt] of consumed.entries()) {
        if (expAt <= now) consumed.delete(k);
      }
    }
    if (consumed.has(parsed.jti)) return false;

    const candidateHash = crypto
      .createHmac("sha256", getSecret())
      .update(`${parsed.jti}:${email.trim().toLowerCase()}:${otp.trim()}`)
      .digest("hex");

    if (!parsed.otpHash || !safeEqual(parsed.otpHash, candidateHash)) {
      return false;
    }

    // Consume challenge so it can never be reused
    consumed.set(parsed.jti, parsed.exp);
    return true;
  } catch {
    return false;
  }
}
