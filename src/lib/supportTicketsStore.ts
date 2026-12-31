import crypto from "crypto";
import fs from "fs";
import path from "path";
import { getSecret, safeEqual } from "@/lib/adminAuth";
import { DATA_DIR } from "@/lib/serverStore";

export type TicketStatus = "open" | "connected" | "resolved";
export type TicketMessageSender = "customer" | "ai" | "superadmin" | "system";

export type SupportTicketMessage = {
  id: string;
  sender: TicketMessageSender;
  text: string;
  createdAt: string;
};

export type SupportTicket = {
  token: string;
  customerName: string;
  customerContact: string;
  locale: "ar" | "en";
  subject: string;
  source: "chat_escalation" | "contact_form";
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  messages: SupportTicketMessage[];
};

type StoredTicketRecord = {
  ticket: SupportTicket;
  secretHash: string;
};

const globalForSupport = globalThis as unknown as {
  __souqSupportTickets?: Map<string, StoredTicketRecord>;
};

const TOKEN_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_TICKETS = 300;
const MAX_MESSAGES_PER_TICKET = 80;

const TICKETS_FILE = path.join(DATA_DIR, "support-tickets.json");

function getSupportStore(): Map<string, StoredTicketRecord> {
  if (!globalForSupport.__souqSupportTickets) {
    let saved: StoredTicketRecord[] = [];
    try {
      saved = JSON.parse(fs.readFileSync(TICKETS_FILE, "utf8"));
    } catch {
      // No saved tickets yet.
    }
    globalForSupport.__souqSupportTickets = new Map(saved.map((r) => [r.ticket.token, r]));
  }
  return globalForSupport.__souqSupportTickets;
}

function saveTickets() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(`${TICKETS_FILE}.tmp`, JSON.stringify([...getSupportStore().values()]));
    fs.renameSync(`${TICKETS_FILE}.tmp`, TICKETS_FILE);
  } catch {
    // Read-only filesystem: tickets stay in memory.
  }
}

function hashCustomerSecret(token: string, rawSecret: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(`${token}:${rawSecret}`)
    .digest("hex");
}

function cleanText(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\0/g, "").trim().slice(0, maxLen);
}

function generateSupportToken(): string {
  const store = getSupportStore();
  const year = new Date().getFullYear();
  for (let attempt = 0; attempt < 10; attempt++) {
    const bytes = crypto.randomBytes(6);
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += TOKEN_ALPHABET[bytes[i] % TOKEN_ALPHABET.length];
    }
    const candidate = `SP-${year}-${code}`;
    if (!store.has(candidate)) return candidate;
  }
  return `SP-${year}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

export function createSupportTicket(input: {
  customerName?: unknown;
  customerContact?: unknown;
  locale?: unknown;
  subject?: unknown;
  source?: "chat_escalation" | "contact_form";
  initialMessage?: unknown;
  transcript?: Array<{ sender: TicketMessageSender; text: string }>;
}): { ticket: SupportTicket; customerSecret: string } {
  const store = getSupportStore();

  // Keep memory bounded
  if (store.size >= MAX_TICKETS) {
    const oldestKey = store.keys().next().value;
    if (oldestKey) store.delete(oldestKey);
  }

  const locale: "ar" | "en" = input.locale === "en" ? "en" : "ar";
  const token = generateSupportToken();
  const customerSecret = crypto.randomBytes(18).toString("base64url");
  const now = new Date().toISOString();

  const customerName =
    cleanText(input.customerName, 80) || (locale === "ar" ? "عميل سوق بوينت" : "Souq Point Visitor");
  const customerContact = cleanText(input.customerContact, 120);
  const subject =
    cleanText(input.subject, 160) ||
    (locale === "ar" ? "طلب تواصل مباشر مع الإدارة العليا" : "Direct SuperAdmin Support Request");
  const source = input.source === "contact_form" ? "contact_form" : "chat_escalation";

  const messages: SupportTicketMessage[] = [];

  // Optional recent AI chat transcript so SuperAdmin has full context
  if (Array.isArray(input.transcript)) {
    for (const item of input.transcript.slice(-12)) {
      const text = cleanText(item?.text, 1200);
      if (!text) continue;
      const sender: TicketMessageSender =
        item.sender === "customer" || item.sender === "ai" || item.sender === "superadmin"
          ? item.sender
          : "system";
      messages.push({
        id: `m-${crypto.randomBytes(6).toString("hex")}`,
        sender,
        text,
        createdAt: now,
      });
    }
  }

  const initialMsg = cleanText(input.initialMessage, 1500);
  if (initialMsg) {
    messages.push({
      id: `m-${crypto.randomBytes(6).toString("hex")}`,
      sender: "customer",
      text: initialMsg,
      createdAt: now,
    });
  }

  messages.push({
    id: `m-${crypto.randomBytes(6).toString("hex")}`,
    sender: "system",
    text:
      locale === "ar"
        ? `تم إنشاء تذكرة الدعم برقم التوكن ${token} وتحويلها مباشرة إلى فريق SuperAdmin.`
        : `Support ticket ${token} created and routed directly to the SuperAdmin desk.`,
    createdAt: now,
  });

  const ticket: SupportTicket = {
    token,
    customerName,
    customerContact,
    locale,
    subject,
    source,
    status: "open",
    createdAt: now,
    updatedAt: now,
    messages,
  };

  store.set(token, {
    ticket,
    secretHash: hashCustomerSecret(token, customerSecret),
  });

  saveTickets();
  return { ticket, customerSecret };
}

export function getTicketForCustomer(
  tokenRaw: string,
  secretRaw: string,
): SupportTicket | null {
  const token = cleanText(tokenRaw, 40).toUpperCase();
  const secret = cleanText(secretRaw, 128);
  if (!token || !secret) return null;
  const record = getSupportStore().get(token);
  if (!record) return null;
  const candidateHash = hashCustomerSecret(token, secret);
  if (!safeEqual(record.secretHash, candidateHash)) return null;
  return record.ticket;
}

export function listAllTicketsForSuperAdmin(): SupportTicket[] {
  const list = Array.from(getSupportStore().values()).map((r) => r.ticket);
  return list.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

export function appendCustomerMessage(
  tokenRaw: string,
  secretRaw: string,
  textRaw: unknown,
): SupportTicket | null {
  const token = cleanText(tokenRaw, 40).toUpperCase();
  const secret = cleanText(secretRaw, 128);
  const text = cleanText(textRaw, 1500);
  if (!token || !secret || !text) return null;

  const record = getSupportStore().get(token);
  if (!record) return null;
  if (!safeEqual(record.secretHash, hashCustomerSecret(token, secret))) {
    return null;
  }

  const now = new Date().toISOString();
  record.ticket.messages.push({
    id: `m-${crypto.randomBytes(6).toString("hex")}`,
    sender: "customer",
    text,
    createdAt: now,
  });
  if (record.ticket.messages.length > MAX_MESSAGES_PER_TICKET) {
    record.ticket.messages = record.ticket.messages.slice(-MAX_MESSAGES_PER_TICKET);
  }
  if (record.ticket.status === "resolved") {
    record.ticket.status = "open";
  }
  record.ticket.updatedAt = now;
  saveTickets();
  return record.ticket;
}

export function updateTicketAsSuperAdmin(
  tokenRaw: string,
  opts: { replyText?: unknown; status?: unknown },
): SupportTicket | null {
  const token = cleanText(tokenRaw, 40).toUpperCase();
  if (!token) return null;
  const record = getSupportStore().get(token);
  if (!record) return null;

  const now = new Date().toISOString();
  const replyText = cleanText(opts.replyText, 1500);
  if (replyText) {
    record.ticket.messages.push({
      id: `m-${crypto.randomBytes(6).toString("hex")}`,
      sender: "superadmin",
      text: replyText,
      createdAt: now,
    });
    if (record.ticket.messages.length > MAX_MESSAGES_PER_TICKET) {
      record.ticket.messages = record.ticket.messages.slice(-MAX_MESSAGES_PER_TICKET);
    }
    if (record.ticket.status === "open") {
      record.ticket.status = "connected";
    }
  }

  if (opts.status === "open" || opts.status === "connected" || opts.status === "resolved") {
    record.ticket.status = opts.status;
  }

  record.ticket.updatedAt = now;
  saveTickets();
  return record.ticket;
}

export function deleteTicketAsSuperAdmin(tokenRaw: string): boolean {
  const token = cleanText(tokenRaw, 40).toUpperCase();
  if (!token) return false;
  const deleted = getSupportStore().delete(token);
  if (deleted) saveTickets();
  return deleted;
}
