import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/adminAuth";

import { getClientIp, isSameOriginSafe } from "@/lib/requestSecurity";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
};

type IncomingFaq = {
  question?: unknown;
  answer?: unknown;
};

type IncomingHistoryItem = {
  role?: unknown;
  text?: unknown;
};

type IncomingContact = {
  whatsapp?: unknown;
  email?: unknown;
  phone?: unknown;
  hours?: unknown;
};

export async function POST(req: NextRequest) {
  if (!isSameOriginSafe(req)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden cross-origin request.", canEscalate: true },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`support-chat:${ip}`, 25, 5 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Rate limit reached. You can connect directly to SuperAdmin with a support token.",
        canEscalate: true,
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

  try {
    const rawText = await req.text();
    if (rawText.length > 24_000) {
      return NextResponse.json(
        { ok: false, error: "Request payload too large.", canEscalate: true },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }

    const body = JSON.parse(rawText) as {
      message?: unknown;
      locale?: unknown;
      history?: IncomingHistoryItem[];
      faqs?: IncomingFaq[];
      contact?: IncomingContact;
    };

    const message = typeof body.message === "string" ? body.message.trim().slice(0, 1200) : "";
    if (!message) {
      return NextResponse.json(
        { ok: false, error: "Message is required.", canEscalate: false },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const locale: "ar" | "en" = body.locale === "en" ? "en" : "ar";

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "خدمة المساعد الذكي غير مفعّلة حالياً على الخادم. يمكنك توليد رقم تذكرة (Token) والتواصل مباشرة مع SuperAdmin الآن."
              : "AI support service is currently unavailable on this server. Generate a Support Token to connect directly with SuperAdmin now.",
          canEscalate: true,
        },
        { status: 503, headers: NO_STORE_HEADERS },
      );
    }

    const faqsList = Array.isArray(body.faqs)
      ? body.faqs
          .slice(0, 25)
          .map((item) => {
            const q = typeof item?.question === "string" ? item.question.trim().slice(0, 220) : "";
            const a = typeof item?.answer === "string" ? item.answer.trim().slice(0, 600) : "";
            return q && a ? `Q: ${q}\nA: ${a}` : "";
          })
          .filter(Boolean)
          .join("\n\n")
      : "";

    const contactWhatsapp =
      typeof body.contact?.whatsapp === "string" ? body.contact.whatsapp.trim().slice(0, 40) : "+966500000000";
    const contactEmail =
      typeof body.contact?.email === "string" ? body.contact.email.trim().slice(0, 80) : "support@souqpoint.sa";
    const contactPhone =
      typeof body.contact?.phone === "string" ? body.contact.phone.trim().slice(0, 40) : "+966500000000";
    const contactHours =
      typeof body.contact?.hours === "string" ? body.contact.hours.trim().slice(0, 120) : "Sat-Thu 9AM-9PM";

    const historyText = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .map((h) => {
            const role = h?.role === "assistant" ? "Assistant" : "Customer";
            const text = typeof h?.text === "string" ? h.text.trim().slice(0, 500) : "";
            return text ? `${role}: ${text}` : "";
          })
          .filter(Boolean)
          .join("\n")
      : "";

    const systemInstruction = `You are the official bilingual customer support assistant for Souq Point (سوق بوينت), a Saudi & GCC e-commerce store platform.
Reply clearly, concisely, and warmly in the same language the customer uses (preferred locale: ${locale === "ar" ? "Arabic" : "English"}).

Key Store Facts:
- Plans: Basic 100 SAR/month (20 products, 50 AI images/mo), Growth 300 SAR/month (500 products, 100 AI images/mo, 3 warehouses), Premium 600 SAR/month (unlimited products & orders, 200 AI images/mo, priority support). All plans include 0% sales commission and instant setup (no free trial plan).
- Payments: Mada, Apple Pay, Visa, Mastercard, STC Pay, Tamara, Tabby, Bank Transfer, Cash on Delivery.
- Shipping: Aramex, SMSA, SPL, DHL, one-click waybills + automated WhatsApp tracking.
- Contact Channels: WhatsApp ${contactWhatsapp}, Phone ${contactPhone}, Email ${contactEmail}, Hours ${contactHours}.

Live Store FAQ Knowledge Base (authoritative — prefer these answers when relevant):
${faqsList || "No additional custom FAQs provided."}

Escalation Rules (CRITICAL):
- Set "needsSuperAdmin": true whenever:
  1. The user explicitly asks to speak to a human, agent, manager, admin, or SuperAdmin (or uses Arabic/Urdu/English phrases like "superadmin", "admin", "human", "token", "تذكرة", "إدارة", "موظف", "بشر", "بات کرنی").
  2. The user reports a billing/payment dispute, refund request, account issue, bug, custom enterprise quote, or asks something you cannot accurately verify from the facts & FAQ above.
  3. The user expresses frustration or says the AI did not solve their issue.
- Otherwise set "needsSuperAdmin": false and give a direct, helpful answer (max 4 short sentences).`;

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const userPrompt = historyText
      ? `Recent conversation:\n${historyText}\n\nLatest customer message:\n${message}`
      : message;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Helpful support reply to the customer.",
            },
            needsSuperAdmin: {
              type: Type.BOOLEAN,
              description:
                "True if the customer asks for a human/SuperAdmin or requires human account/billing escalation.",
            },
            handoffReason: {
              type: Type.STRING,
              description: "Short reason for SuperAdmin escalation if needsSuperAdmin is true.",
            },
          },
          required: ["reply", "needsSuperAdmin", "handoffReason"],
        },
      },
    });

    const rawOutput = response.text?.trim() || "";
    if (!rawOutput) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "تعذر الحصول على رد فوري من المساعد الذكي. يمكنك التحويل مباشرة إلى SuperAdmin وتوليد رقم تذكرة."
              : "Could not receive an AI reply right now. Please escalate directly to SuperAdmin with a Support Token.",
          canEscalate: true,
        },
        { status: 502, headers: NO_STORE_HEADERS },
      );
    }

    let parsed: { reply?: string; needsSuperAdmin?: boolean; handoffReason?: string } = {};
    try {
      parsed = JSON.parse(rawOutput);
    } catch {
      parsed = { reply: rawOutput, needsSuperAdmin: false, handoffReason: "" };
    }

    return NextResponse.json(
      {
        ok: true,
        reply: typeof parsed.reply === "string" && parsed.reply.trim() ? parsed.reply.trim() : rawOutput,
        needsSuperAdmin: Boolean(parsed.needsSuperAdmin),
        handoffReason: typeof parsed.handoffReason === "string" ? parsed.handoffReason.trim() : "",
      },
      { headers: NO_STORE_HEADERS },
    );
  } catch (err: unknown) {
    const statusCode =
      typeof err === "object" &&
      err !== null &&
      "status" in err &&
      typeof (err as { status?: unknown }).status === "number"
        ? (err as { status: number }).status
        : 502;
    const safeStatus = statusCode === 429 ? 429 : 502;

    return NextResponse.json(
      {
        ok: false,
        error:
          safeStatus === 429
            ? "AI support is busy right now. Tap below to generate a Support Token and talk directly with SuperAdmin."
            : "AI support encountered a temporary connection issue. Tap below to generate a Support Token and connect directly with SuperAdmin.",
        canEscalate: true,
      },
      { status: safeStatus, headers: NO_STORE_HEADERS },
    );
  }
}
