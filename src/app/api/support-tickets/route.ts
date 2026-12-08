import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  SUPERADMIN_COOKIE,
  checkRateLimit,
  verifySessionToken,
} from "@/lib/adminAuth";
import {
  appendCustomerMessage,
  createSupportTicket,
  deleteTicketAsSuperAdmin,
  getTicketForCustomer,
  listAllTicketsForSuperAdmin,
  updateTicketAsSuperAdmin,
  type TicketMessageSender,
} from "@/lib/supportTicketsStore";

import { getClientIp, isSameOriginSafe } from "@/lib/requestSecurity";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
};

async function isVerifiedSuperAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SUPERADMIN_COOKIE)?.value;
  return verifySessionToken(token).valid;
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token")?.trim() || "";
  const secret = req.nextUrl.searchParams.get("secret")?.trim() || "";

  // Customer polling their own scoped support token
  if (token && secret) {
    const ticket = getTicketForCustomer(token, secret);
    if (!ticket) {
      return NextResponse.json(
        { ok: false, error: "Invalid or expired support token." },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }
    return NextResponse.json({ ok: true, ticket }, { headers: NO_STORE_HEADERS });
  }

  // SuperAdmin inbox listing requires verified HttpOnly SuperAdmin session
  const isAdmin = await isVerifiedSuperAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { ok: false, error: "SuperAdmin authentication required." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const tickets = listAllTicketsForSuperAdmin();
  return NextResponse.json({ ok: true, tickets }, { headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  if (!isSameOriginSafe(req)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden cross-origin request." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`ticket-create:${ip}`, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many ticket requests. Please wait a few minutes." },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(limit.retryAfterSec),
        },
      },
    );
  }

  try {
    const rawText = await req.text();
    if (rawText.length > 24_000) {
      return NextResponse.json(
        { ok: false, error: "Payload too large." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const body = JSON.parse(rawText) as {
      customerName?: unknown;
      customerContact?: unknown;
      locale?: unknown;
      subject?: unknown;
      source?: unknown;
      initialMessage?: unknown;
      transcript?: Array<{ sender?: unknown; text?: unknown }>;
    };

    const transcript = Array.isArray(body.transcript)
      ? body.transcript
          .slice(-12)
          .map((item) => {
            const sender: TicketMessageSender =
              item?.sender === "customer" ||
              item?.sender === "ai" ||
              item?.sender === "superadmin"
                ? item.sender
                : "system";
            const text = typeof item?.text === "string" ? item.text : "";
            return { sender, text };
          })
          .filter((it) => it.text.trim().length > 0)
      : undefined;

    const { ticket, customerSecret } = createSupportTicket({
      customerName: body.customerName,
      customerContact: body.customerContact,
      locale: body.locale,
      subject: body.subject,
      source: body.source === "contact_form" ? "contact_form" : "chat_escalation",
      initialMessage: body.initialMessage,
      transcript,
    });

    return NextResponse.json(
      { ok: true, ticket, customerSecret },
      { status: 201, headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!isSameOriginSafe(req)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden cross-origin request." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const ip = getClientIp(req);

  try {
    const rawText = await req.text();
    if (rawText.length > 8192) {
      return NextResponse.json(
        { ok: false, error: "Payload too large." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const body = JSON.parse(rawText) as {
      role?: unknown;
      token?: unknown;
      secret?: unknown;
      message?: unknown;
      status?: unknown;
    };

    const token = typeof body.token === "string" ? body.token.trim() : "";
    if (!token) {
      return NextResponse.json(
        { ok: false, error: "Support token is required." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    // SuperAdmin reply or status change
    if (body.role === "superadmin") {
      const isAdmin = await isVerifiedSuperAdmin();
      if (!isAdmin) {
        return NextResponse.json(
          { ok: false, error: "SuperAdmin authentication required." },
          { status: 401, headers: NO_STORE_HEADERS },
        );
      }
      const updated = updateTicketAsSuperAdmin(token, {
        replyText: body.message,
        status: body.status,
      });
      if (!updated) {
        return NextResponse.json(
          { ok: false, error: "Ticket not found." },
          { status: 404, headers: NO_STORE_HEADERS },
        );
      }
      return NextResponse.json({ ok: true, ticket: updated }, { headers: NO_STORE_HEADERS });
    }

    // Customer follow-up message
    const limit = checkRateLimit(`ticket-msg:${ip}`, 40, 5 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many messages. Please pause briefly." },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            "Retry-After": String(limit.retryAfterSec),
          },
        },
      );
    }

    const secret = typeof body.secret === "string" ? body.secret.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!secret || !message) {
      return NextResponse.json(
        { ok: false, error: "Token credentials and message are required." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const updated = appendCustomerMessage(token, secret, message);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Invalid token credentials." },
        { status: 403, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json({ ok: true, ticket: updated }, { headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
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

  const isAdmin = await isVerifiedSuperAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { ok: false, error: "SuperAdmin authentication required." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const token = req.nextUrl.searchParams.get("token")?.trim() || "";
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Support token is required." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const deleted = deleteTicketAsSuperAdmin(token);
  return NextResponse.json({ ok: deleted }, { headers: NO_STORE_HEADERS });
}
