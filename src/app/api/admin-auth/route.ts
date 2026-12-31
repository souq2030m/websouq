import { NextRequest, NextResponse } from "next/server";
import {
  SUPERADMIN_COOKIE,
  checkRateLimit,
  createOtpChallenge,
  createSessionToken,
  generateOtpCode,
  getAdminSession,
  getSuperAdminEmail,
  verifyOtpChallenge,
} from "@/lib/adminAuth";

import { getClientIp, isSameOriginSafe } from "@/lib/requestSecurity";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
};

function isHttpsRequest(req: NextRequest): boolean {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0]?.trim() === "https";
  return req.nextUrl.protocol === "https:";
}

function setSessionCookie(res: NextResponse, req: NextRequest, value: string, maxAge: number) {
  const secure = isHttpsRequest(req);
  const parts = [
    `${SUPERADMIN_COOKIE}=${value}`,
    "Path=/",
    "HttpOnly",
    `Max-Age=${maxAge}`,
  ];
  if (secure) {
    parts.push("Secure", "SameSite=None", "Partitioned");
  } else {
    parts.push("SameSite=Lax");
  }
  res.headers.append("Set-Cookie", parts.join("; "));
}

export async function GET() {
  const check = await getAdminSession();
  return NextResponse.json(
    {
      authenticated: check.valid,
      email: check.valid ? check.email : null,
    },
    { headers: NO_STORE_HEADERS },
  );
}

export async function POST(req: NextRequest) {
  if (!isSameOriginSafe(req)) {
    return NextResponse.json(
      { ok: false, code: "CROSS_ORIGIN", error: "Forbidden cross-origin request." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const ip = getClientIp(req);

  try {
    const rawText = await req.text();
    if (rawText.length > 4096) {
      return NextResponse.json(
        { ok: false, code: "PAYLOAD_TOO_LARGE", error: "Payload too large." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const body = JSON.parse(rawText) as {
      action?: unknown;
      email?: unknown;
      otp?: unknown;
      challenge?: unknown;
    };

    const action = typeof body.action === "string" ? body.action : "";
    const allowedEmail = getSuperAdminEmail();
    const submittedEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!submittedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submittedEmail)) {
      return NextResponse.json(
        { ok: false, code: "INVALID_EMAIL", error: "Please enter a valid email address." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    if (action === "request-otp") {
      const limit = checkRateLimit(`otp-req:${ip}`, 8, 10 * 60 * 1000);
      if (!limit.allowed) {
        return NextResponse.json(
          {
            ok: false,
            code: "RATE_LIMITED",
            retryAfterSec: limit.retryAfterSec,
            error: "Too many OTP requests. Please try again shortly.",
          },
          {
            status: 429,
            headers: {
              ...NO_STORE_HEADERS,
              "Retry-After": String(limit.retryAfterSec),
            },
          },
        );
      }

      if (submittedEmail !== allowedEmail) {
        return NextResponse.json(
          {
            ok: false,
            code: "UNAUTHORIZED_EMAIL",
            error: "Unauthorized email. Only the registered SuperAdmin email can access this gate.",
          },
          { status: 403, headers: NO_STORE_HEADERS },
        );
      }

      const otp = generateOtpCode();
      const challenge = createOtpChallenge(submittedEmail, otp);
      const resendKey = process.env.RESEND_API_KEY?.trim();
      const fromEmail =
        process.env.OTP_FROM_EMAIL?.trim() || "Souq Point Security <onboarding@resend.dev>";

      // Never expose an OTP in production: without mail delivery the gate stays closed.
      if (!resendKey && process.env.NODE_ENV === "production") {
        return NextResponse.json(
          { ok: false, code: "EMAIL_DELIVERY_FAILED", error: "Verification email is not configured." },
          { status: 503, headers: NO_STORE_HEADERS },
        );
      }

      if (resendKey) {
        const mailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [submittedEmail],
            subject: `Souq Point SuperAdmin OTP: ${otp}`,
            html: `<div style="font-family:sans-serif;padding:24px;background:#0B1F35;color:#fff;border-radius:16px">
              <h2 style="margin:0 0 8px;color:#C5A86E">Souq Point SuperAdmin Login</h2>
              <p style="margin:0 0 18px;color:#dbe7f0">Use this 6-digit verification code to unlock the Store Customizer:</p>
              <div style="font-size:32px;font-weight:900;letter-spacing:8px;padding:16px 24px;background:#112E4D;border-radius:12px;display:inline-block;color:#7CC8CE">${otp}</div>
              <p style="margin:18px 0 0;font-size:12px;color:#9bb3c7">Valid for 5 minutes. Single-use only. Never share this code.</p>
            </div>`,
          }),
        });

        if (mailRes.ok) {
          return NextResponse.json(
            {
              ok: true,
              code: "OTP_SENT",
              delivery: "email",
              challenge,
              message: "Real 6-digit OTP sent to your SuperAdmin email inbox.",
            },
            { headers: NO_STORE_HEADERS },
          );
        }

        return NextResponse.json(
          {
            ok: false,
            code: "EMAIL_DELIVERY_FAILED",
            error: "Unable to send verification email. Check mail settings.",
          },
          { status: 502, headers: NO_STORE_HEADERS },
        );
      }

      // Local development only
      return NextResponse.json(
        {
          ok: true,
          code: "OTP_SENT",
          delivery: "sandbox",
          challenge,
          sandboxOtp: otp,
          message:
            "SuperAdmin email verified. Configure RESEND_API_KEY in Secrets for live inbox delivery; preview OTP issued below.",
        },
        { headers: NO_STORE_HEADERS },
      );
    }

    if (action === "verify-otp") {
      const limit = checkRateLimit(`otp-ver:${ip}`, 10, 10 * 60 * 1000);
      if (!limit.allowed) {
        return NextResponse.json(
          {
            ok: false,
            code: "RATE_LIMITED",
            retryAfterSec: limit.retryAfterSec,
            error: "Too many verification attempts. Please wait and try again.",
          },
          {
            status: 429,
            headers: {
              ...NO_STORE_HEADERS,
              "Retry-After": String(limit.retryAfterSec),
            },
          },
        );
      }

      if (submittedEmail !== allowedEmail) {
        return NextResponse.json(
          { ok: false, code: "UNAUTHORIZED_EMAIL", error: "Unauthorized email." },
          { status: 403, headers: NO_STORE_HEADERS },
        );
      }

      const otp = typeof body.otp === "string" ? body.otp.trim() : "";
      const challenge = typeof body.challenge === "string" ? body.challenge.trim() : "";

      if (!/^\d{6}$/.test(otp) || !challenge || !verifyOtpChallenge(challenge, submittedEmail, otp)) {
        return NextResponse.json(
          {
            ok: false,
            code: "INVALID_OTP",
            error: "Invalid, expired, or already-used 6-digit OTP code.",
          },
          { status: 401, headers: NO_STORE_HEADERS },
        );
      }

      const token = createSessionToken(submittedEmail);
      const res = NextResponse.json(
        {
          ok: true,
          code: "AUTHENTICATED",
          authenticated: true,
          email: submittedEmail,
        },
        { headers: NO_STORE_HEADERS },
      );
      setSessionCookie(res, req, token, 7 * 24 * 60 * 60);
      return res;
    }

    return NextResponse.json(
      { ok: false, code: "INVALID_ACTION", error: "Invalid action." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, code: "BAD_REQUEST", error: "Bad request." },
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
  const res = NextResponse.json(
    { ok: true, authenticated: false },
    { headers: NO_STORE_HEADERS },
  );
  setSessionCookie(res, req, "", 0);
  return res;
}
