"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Headphones,
  HelpCircle,
  Inbox,
  Loader2,
  MessageCircle,
  Pencil,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { useStoreCustomizer, type PageContentItem } from "@/lib/storeCustomizer";
import type { SupportTicket } from "@/lib/supportTicketsStore";

type ChatMessage = {
  id: string;
  sender: "customer" | "ai" | "superadmin" | "system";
  text: string;
  suggestEscalate?: boolean;
  isError?: boolean;
};

type SavedCustomerTicket = {
  token: string;
  secret: string;
};

const ACTIVE_TICKET_STORAGE_KEY = "souq_point_active_support_token_v1";

function sanitizeWaDigits(num: string): string {
  const digits = num.replace(/[^\d]/g, "");
  return digits || "966500000000";
}

export function AiChatBot({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const {
    config,
    adminMode,
    supportChatOpen,
    setSupportChatOpen,
    supportChatTab,
    setSupportChatTab,
    addManagedPageItem,
    updateManagedPageItem,
    removeManagedPageItem,
    notify,
  } = useStoreCustomizer();

  const contact = config.contactConfig;
  const faqItems = useMemo(
    () => config.managedPages.faqPage?.items ?? [],
    [config.managedPages.faqPage],
  );

  // Visitor AI Chat State
  const welcomeText = isAr ? contact.chatWelcomeAr : contact.chatWelcomeEn;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const displayMessages = useMemo<ChatMessage[]>(
    () => [{ id: "welcome", sender: "ai", text: welcomeText }, ...messages],
    [welcomeText, messages],
  );
  const [input, setInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // SuperAdmin Escalation Form + Active Live Ticket State
  const [showEscalateForm, setShowEscalateForm] = useState(false);
  const [escName, setEscName] = useState("");
  const [escContact, setEscContact] = useState("");
  const [escSubject, setEscSubject] = useState("");
  const [escLoading, setEscLoading] = useState(false);

  const [savedTicket, setSavedTicket] = useState<SavedCustomerTicket | null>(null);
  const [liveTicket, setLiveTicket] = useState<SupportTicket | null>(null);
  const [copiedToken, setCopiedToken] = useState(false);
  const [sendingTicketMsg, setSendingTicketMsg] = useState(false);

  // SuperAdmin Inbox State (only used when adminMode === true)
  const [adminTickets, setAdminTickets] = useState<SupportTicket[]>([]);
  const [adminTicketsLoading, setAdminTicketsLoading] = useState(false);
  const [selectedAdminToken, setSelectedAdminToken] = useState<string | null>(null);
  const [adminReplyInput, setAdminReplyInput] = useState("");
  const [adminReplySending, setAdminReplySending] = useState(false);

  // SuperAdmin FAQ Quick CRUD State
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqTagAr, setFaqTagAr] = useState("");
  const [faqTagEn, setFaqTagEn] = useState("");
  const [faqQAr, setFaqQAr] = useState("");
  const [faqQEn, setFaqQEn] = useState("");
  const [faqAAr, setFaqAAr] = useState("");
  const [faqAEn, setFaqAEn] = useState("");

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // Restore saved customer support token from localStorage on mount & whenever chat opens
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(ACTIVE_TICKET_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<SavedCustomerTicket>;
          if (typeof parsed.token === "string" && typeof parsed.secret === "string") {
            setSavedTicket((prev) =>
              prev && prev.token === parsed.token && prev.secret === parsed.secret
                ? prev
                : { token: parsed.token!, secret: parsed.secret! },
            );
          }
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [supportChatOpen]);

  // Poll customer's live SuperAdmin ticket every 3.5s while open
  const fetchCustomerTicket = useCallback(async (tk: SavedCustomerTicket) => {
    try {
      const res = await fetch(
        `/api/support-tickets?token=${encodeURIComponent(tk.token)}&secret=${encodeURIComponent(tk.secret)}`,
        { cache: "no-store" },
      );
      if (!res.ok) {
        if (res.status === 404) {
          setLiveTicket(null);
          setSavedTicket(null);
          try {
            window.localStorage.removeItem(ACTIVE_TICKET_STORAGE_KEY);
          } catch {
            // ignore
          }
        }
        return;
      }
      const data = (await res.json()) as { ok?: boolean; ticket?: SupportTicket };
      if (data.ok && data.ticket) {
        setLiveTicket(data.ticket);
      }
    } catch {
      // ignore transient network errors
    }
  }, []);

  useEffect(() => {
    if (!supportChatOpen || !savedTicket) return;
    const initTimer = window.setTimeout(() => {
      void fetchCustomerTicket(savedTicket);
    }, 0);
    const id = window.setInterval(() => {
      void fetchCustomerTicket(savedTicket);
    }, 3500);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, [supportChatOpen, savedTicket, fetchCustomerTicket]);

  // Poll SuperAdmin Inbox when adminMode && inbox tab open
  const fetchAdminInbox = useCallback(async () => {
    if (!adminMode) return;
    setAdminTicketsLoading(true);
    try {
      const res = await fetch("/api/support-tickets", {
        credentials: "include",
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as { ok?: boolean; tickets?: SupportTicket[] };
      if (data.ok && Array.isArray(data.tickets)) {
        setAdminTickets(data.tickets);
      }
    } catch {
      // ignore
    } finally {
      setAdminTicketsLoading(false);
    }
  }, [adminMode]);

  useEffect(() => {
    if (!supportChatOpen || !adminMode || supportChatTab !== "inbox") return;
    const initTimer = window.setTimeout(() => {
      void fetchAdminInbox();
    }, 0);
    const id = window.setInterval(() => {
      void fetchAdminInbox();
    }, 4000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, [supportChatOpen, adminMode, supportChatTab, fetchAdminInbox]);

  // Auto-scroll to latest message
  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, liveTicket?.messages.length, showEscalateForm, supportChatOpen]);

  // Hide widget for regular visitors if disabled in Contact settings
  if (!contact.chatEnabled && !adminMode) {
    return null;
  }

  const handleFaqChipClick = (faq: PageContentItem) => {
    const q = isAr ? faq.titleAr : faq.titleEn;
    const a = isAr ? faq.bodyAr : faq.bodyEn;
    const extra = isAr ? faq.highlightAr : faq.highlightEn;
    const fullAnswer = extra ? `${a}\n\n${extra}` : a;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "customer", text: q },
      { id: `f-${Date.now() + 1}`, sender: "ai", text: fullAnswer },
    ]);
  };

  const sendAiMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || aiLoading) return;

    // If customer is currently inside a live SuperAdmin ticket thread, append message to ticket!
    if (savedTicket && liveTicket) {
      setSendingTicketMsg(true);
      setInput("");
      try {
        const res = await fetch("/api/support-tickets", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
          body: JSON.stringify({
            role: "customer",
            token: savedTicket.token,
            secret: savedTicket.secret,
            message: trimmed,
          }),
        });
        const data = (await res.json()) as { ok?: boolean; ticket?: SupportTicket };
        if (data.ok && data.ticket) {
          setLiveTicket(data.ticket);
        }
      } catch {
        notify(
          isAr ? "تعذر إرسال الرسالة، حاول مجدداً." : "Could not send message. Please retry.",
          "alert",
        );
      } finally {
        setSendingTicketMsg(false);
      }
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "customer",
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg].slice(-8);
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setAiLoading(true);

    try {
      const res = await fetch("/api/support-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          message: trimmed,
          locale,
          history: nextHistory.map((m) => ({
            role: m.sender === "customer" ? "customer" : "assistant",
            text: m.text,
          })),
          faqs: faqItems.map((f) => ({
            question: isAr ? f.titleAr : f.titleEn,
            answer: isAr ? f.bodyAr : f.bodyEn,
          })),
          contact: {
            whatsapp: contact.whatsappNumber,
            email: contact.emailAddress,
            phone: contact.phoneNumber,
            hours: isAr ? contact.hoursAr : contact.hoursEn,
          },
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        needsSuperAdmin?: boolean;
        handoffReason?: string;
        error?: string;
        canEscalate?: boolean;
      };

      if (!res.ok || !data.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            sender: "system",
            text:
              data.error ||
              (isAr
                ? "تعذر الاتصال بالمساعد الذكي حالياً. يمكنك توليد رقم تذكرة (Token) والتحدث مباشرة مع SuperAdmin الآن."
                : "AI assistant is temporarily unavailable. Generate a live Support Token below to talk directly with SuperAdmin."),
            suggestEscalate: true,
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: "ai",
          text: data.reply || "",
          suggestEscalate: Boolean(data.needsSuperAdmin),
        },
      ]);
      if (data.needsSuperAdmin && data.handoffReason && !escSubject) {
        setEscSubject(data.handoffReason);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: "system",
          text: isAr
            ? "حدث انقطاع مؤقت بالاتصال. يمكنك التصعيد الفوري إلى SuperAdmin وتوليد رقم تذكرة."
            : "Connection interrupted. You can escalate directly to SuperAdmin and generate a Support Token.",
          suggestEscalate: true,
          isError: true,
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateSuperAdminToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (escLoading) return;
    setEscLoading(true);
    try {
      const res = await fetch("/api/support-tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          customerName: escName.trim() || (isAr ? "عميل سوق بوينت" : "Souq Point Customer"),
          customerContact: escContact.trim(),
          locale,
          subject:
            escSubject.trim() ||
            (isAr ? "تصعيد محادثة مباشرة إلى SuperAdmin" : "Live Chat Escalation to SuperAdmin"),
          source: "chat_escalation",
          transcript: messages
            .filter((m) => m.id !== "welcome")
            .slice(-10)
            .map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        ticket?: SupportTicket;
        customerSecret?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.ticket || !data.customerSecret) {
        notify(
          data.error ||
            (isAr ? "تعذر توليد التوكن، حاول مرة أخرى." : "Failed to generate support token."),
          "alert",
        );
        return;
      }

      const cred: SavedCustomerTicket = {
        token: data.ticket.token,
        secret: data.customerSecret,
      };
      setSavedTicket(cred);
      setLiveTicket(data.ticket);
      setShowEscalateForm(false);
      try {
        window.localStorage.setItem(ACTIVE_TICKET_STORAGE_KEY, JSON.stringify(cred));
      } catch {
        // ignore
      }
      notify(
        isAr
          ? `تم توليد توكن الدعم ${data.ticket.token} وربطك مع SuperAdmin`
          : `Support Token ${data.ticket.token} generated — connected to SuperAdmin`,
        "success",
      );
    } catch {
      notify(
        isAr ? "تعذر الاتصال بالخادم لتوليد التوكن." : "Network error while generating token.",
        "alert",
      );
    } finally {
      setEscLoading(false);
    }
  };

  const handleCopyToken = async (tk: string) => {
    try {
      await navigator.clipboard.writeText(tk);
      setCopiedToken(true);
      window.setTimeout(() => setCopiedToken(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleLeaveTicketToAi = () => {
    setSavedTicket(null);
    setLiveTicket(null);
    try {
      window.localStorage.removeItem(ACTIVE_TICKET_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // SuperAdmin Ticket Reply & Status
  const selectedAdminTicket =
    adminTickets.find((t) => t.token === selectedAdminToken) ?? adminTickets[0] ?? null;

  const handleAdminReply = async (
    token: string,
    opts: { message?: string; status?: "open" | "connected" | "resolved" },
  ) => {
    setAdminReplySending(true);
    try {
      const res = await fetch("/api/support-tickets", {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          role: "superadmin",
          token,
          message: opts.message,
          status: opts.status,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; ticket?: SupportTicket };
      if (data.ok && data.ticket) {
        setAdminTickets((prev) =>
          prev.map((t) => (t.token === token ? data.ticket! : t)),
        );
        if (opts.message) setAdminReplyInput("");
        notify(isAr ? "تم إرسال رد SuperAdmin بنجاح" : "SuperAdmin reply sent live", "success");
      }
    } catch {
      notify(isAr ? "تعذر تحديث التذكرة" : "Could not update ticket", "alert");
    } finally {
      setAdminReplySending(false);
    }
  };

  const handleAdminDeleteTicket = async (token: string) => {
    try {
      const res = await fetch(`/api/support-tickets?token=${encodeURIComponent(token)}`, {
        method: "DELETE",
        credentials: "include",
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
      if (res.ok) {
        setAdminTickets((prev) => prev.filter((t) => t.token !== token));
        if (selectedAdminToken === token) setSelectedAdminToken(null);
        notify(isAr ? "تم حذف التذكرة" : "Ticket deleted", "info");
      }
    } catch {
      // ignore
    }
  };

  // SuperAdmin FAQ CRUD inside Chat Widget
  const startEditFaq = (item: PageContentItem) => {
    setEditingFaqId(item.id);
    setFaqTagAr(item.tagAr);
    setFaqTagEn(item.tagEn);
    setFaqQAr(item.titleAr);
    setFaqQEn(item.titleEn);
    setFaqAAr(item.bodyAr);
    setFaqAEn(item.bodyEn);
  };

  const resetFaqForm = () => {
    setEditingFaqId(null);
    setFaqTagAr("");
    setFaqTagEn("");
    setFaqQAr("");
    setFaqQEn("");
    setFaqAAr("");
    setFaqAEn("");
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    const qAr = faqQAr.trim() || faqQEn.trim();
    const qEn = faqQEn.trim() || faqQAr.trim();
    const aAr = faqAAr.trim() || faqAEn.trim();
    const aEn = faqAEn.trim() || faqAAr.trim();
    if (!qAr || !aAr) return;

    const payload = {
      tagAr: faqTagAr.trim() || "سؤال شائع",
      tagEn: faqTagEn.trim() || "General FAQ",
      titleAr: qAr,
      titleEn: qEn,
      bodyAr: aAr,
      bodyEn: aEn,
    };

    if (editingFaqId) {
      updateManagedPageItem("faqPage", editingFaqId, payload);
      notify(isAr ? "تم تحديث السؤال في الدردشة والموقع" : "FAQ updated live across Chat & Site", "success");
    } else {
      addManagedPageItem("faqPage", payload);
      notify(isAr ? "تمت إضافة السؤال الجديد بنجاح" : "New FAQ added to Chat & Contact page", "success");
    }
    resetFaqForm();
  };

  const waHrefWithToken = liveTicket
    ? `https://wa.me/${sanitizeWaDigits(contact.whatsappNumber)}?text=${encodeURIComponent(
        isAr
          ? `مرحباً SuperAdmin، لدي تذكرة دعم نشطة برقم التوكن: ${liveTicket.token}\nالموضوع: ${liveTicket.subject}`
          : `Hello SuperAdmin, I have an active Support Token: ${liveTicket.token}\nSubject: ${liveTicket.subject}`,
      )}`
    : `https://wa.me/${sanitizeWaDigits(contact.whatsappNumber)}`;

  const openTicketCount = adminTickets.filter((t) => t.status !== "resolved").length;

  return (
    <>
      <button
        type="button"
        onClick={() => setSupportChatOpen(!supportChatOpen)}
        aria-label={isAr ? "دعم سوق بوينت المباشر" : "Souq Point Live Support"}
        className={`fixed bottom-24 z-50 flex items-center gap-2.5 rounded-full bg-[var(--souq-primary)] px-4 py-3 text-white shadow-2xl border border-white/20 hover:bg-[#193d63] transition cursor-pointer ${
          isAr ? "left-6" : "right-6"
        }`}
      >
        {supportChatOpen ? (
          <X size={20} />
        ) : (
          <>
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[var(--souq-gold)] text-[var(--souq-primary)]">
              <Headphones size={17} />
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[var(--souq-primary)]" />
            </span>
            <span className="hidden sm:inline text-xs font-extrabold whitespace-nowrap">
              {isAr ? "الدعم المباشر & AI" : "Live AI & Support"}
            </span>
          </>
        )}
      </button>

      <AnimatePresence>
        {supportChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`fixed bottom-40 z-50 w-[min(94vw,420px)] rounded-3xl bg-white text-[#0B1F35] border border-[#0B1F35]/12 shadow-2xl overflow-hidden flex flex-col max-h-[min(78vh,640px)] ${
              isAr ? "left-4 sm:left-6" : "right-4 sm:right-6"
            }`}
          >
            {/* Header */}
            <div className="bg-[#0B1F35] text-white px-4 py-3.5 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-9 w-9 shrink-0 rounded-2xl bg-[var(--souq-gold)] text-[#0B1F35] flex items-center justify-center">
                    {liveTicket ? <Ticket size={18} /> : <Bot size={19} />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-black truncate">
                      {liveTicket
                        ? isAr
                          ? "متصل مع SuperAdmin"
                          : "Connected to SuperAdmin"
                        : isAr
                          ? contact.chatBotNameAr
                          : contact.chatBotNameEn}
                    </div>
                    <div className="text-[11px] text-white/75 flex items-center gap-1.5 truncate">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                      {liveTicket
                        ? liveTicket.token
                        : isAr
                          ? "ذكاء اصطناعي حي + تصعيد فوري للإدارة"
                          : "Live Gemini AI + Instant SuperAdmin Handoff"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSupportChatOpen(false)}
                  aria-label="Close support chat"
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {/* SuperAdmin-only Navigation Tabs inside Widget */}
              {adminMode && (
                <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-white/10 p-1 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSupportChatTab("chat")}
                    className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition cursor-pointer ${
                      supportChatTab === "chat"
                        ? "bg-white text-[#0B1F35]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    <Sparkles size={12} />
                    <span>{isAr ? "الدردشة" : "Chat"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSupportChatTab("inbox")}
                    className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition cursor-pointer ${
                      supportChatTab === "inbox"
                        ? "bg-white text-[#0B1F35]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    <Inbox size={12} />
                    <span>
                      {isAr ? "التذاكر" : "Inbox"}
                      {openTicketCount > 0 ? ` (${openTicketCount})` : ""}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSupportChatTab("faqs")}
                    className={`flex items-center justify-center gap-1 rounded-lg py-1.5 transition cursor-pointer ${
                      supportChatTab === "faqs"
                        ? "bg-white text-[#0B1F35]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    <HelpCircle size={12} />
                    <span>{isAr ? "الأسئلة" : "FAQs"}</span>
                  </button>
                </div>
              )}
            </div>

            {/* ================= TAB 1: VISITOR AI + LIVE SUPERADMIN CHAT ================= */}
            {(!adminMode || supportChatTab === "chat") && (
              <>
                {/* Active SuperAdmin Token Banner */}
                {liveTicket && (
                  <div className="bg-[#F4F8FB] border-b border-[#0B1F35]/10 px-4 py-2.5 shrink-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#4A627A]">
                            {isAr ? "رقم تذكرة الدعم (Token):" : "Live Support Token:"}
                          </div>
                          <div className="text-sm font-black tracking-wider text-[#0B1F35]">
                            {liveTicket.token}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyToken(liveTicket.token)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#0B1F35]/15 bg-white px-2.5 py-1 text-[11px] font-bold text-[#0B1F35] hover:bg-[#0B1F35]/5 cursor-pointer"
                        >
                          {copiedToken ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                          <span>{copiedToken ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ" : "Copy"}</span>
                        </button>
                        <a
                          href={waHrefWithToken}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#15803D]"
                        >
                          <MessageCircle size={12} />
                          <span>{isAr ? "واتساب" : "WA"}</span>
                        </a>
                      </div>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#4A627A]">
                      <span>
                        {isAr ? "الحالة:" : "Status:"}{" "}
                        <strong className="text-[#0B1F35]">
                          {liveTicket.status === "resolved"
                            ? isAr
                              ? "تم الحل"
                              : "Resolved"
                            : liveTicket.status === "connected"
                              ? isAr
                                ? "SuperAdmin يرد عليك"
                                : "SuperAdmin Active"
                              : isAr
                                ? "بانتظار رد SuperAdmin"
                                : "Waiting for SuperAdmin"}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={handleLeaveTicketToAi}
                        className="font-bold text-[var(--souq-primary)] underline hover:opacity-80 cursor-pointer"
                      >
                        {isAr ? "عودة لمحادثة AI" : "Back to AI Chat"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Messages Scroll Body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAFCFE]">
                  {liveTicket ? (
                    <>
                      {liveTicket.messages.map((m) => {
                        const isCustomer = m.sender === "customer";
                        const isSuperAdmin = m.sender === "superadmin";
                        const isSystem = m.sender === "system";
                        return (
                          <div
                            key={m.id}
                            className={`flex ${
                              isSystem
                                ? "justify-center"
                                : isCustomer
                                  ? "justify-end"
                                  : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                                isSystem
                                  ? "bg-[#EBF4F6] text-[#0B1F35] text-center font-semibold border border-[#0B1F35]/10"
                                  : isCustomer
                                    ? "bg-[#0B1F35] text-white"
                                    : isSuperAdmin
                                      ? "bg-[#FEF9EC] text-[#0B1F35] border border-[#C5A86E]/50"
                                      : "bg-white text-[#0B1F35] border border-[#0B1F35]/10"
                              }`}
                            >
                              {isSuperAdmin && (
                                <div className="mb-1 flex items-center gap-1 text-[10px] font-black text-[#8B6B28]">
                                  <ShieldCheck size={11} />
                                  <span>SuperAdmin · Souq Point</span>
                                </div>
                              )}
                              {m.text}
                            </div>
                          </div>
                        );
                      })}
                    </>
                  ) : (
                    <>
                      {displayMessages.map((m) => (
                        <div key={m.id} className="space-y-2">
                          <div
                            className={`flex ${
                              m.sender === "customer" ? "justify-end" : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                                m.sender === "customer"
                                  ? "bg-[#0B1F35] text-white"
                                  : m.isError
                                    ? "bg-[#FFF7ED] text-[#7C2D12] border border-[#FDBA74]"
                                    : "bg-white text-[#0B1F35] border border-[#0B1F35]/10 shadow-xs"
                              }`}
                            >
                              {m.text}
                            </div>
                          </div>

                          {m.suggestEscalate && !showEscalateForm && (
                            <div className="rounded-2xl border border-[#C5A86E]/50 bg-[#FEFBF3] p-3">
                              <p className="text-[11px] font-bold text-[#0B1F35] leading-relaxed">
                                {isAr
                                  ? contact.superAdminEscalationHintAr
                                  : contact.superAdminEscalationHintEn}
                              </p>
                              <button
                                type="button"
                                onClick={() => setShowEscalateForm(true)}
                                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F35] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#193d63] transition cursor-pointer"
                              >
                                <UserCheck size={14} />
                                <span>
                                  {isAr
                                    ? "تواصل مع SuperAdmin وتوليد Token فوري"
                                    : "Connect to SuperAdmin & Generate Token"}
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}

                      {aiLoading && (
                        <div className="flex justify-start">
                          <div className="inline-flex items-center gap-2 rounded-2xl bg-white border border-[#0B1F35]/10 px-3.5 py-2 text-xs font-semibold text-[#4A627A]">
                            <Loader2 size={14} className="animate-spin text-[var(--souq-primary)]" />
                            <span>{isAr ? "جاري تحليل سؤالك..." : "Thinking..."}</span>
                          </div>
                        </div>
                      )}

                      {/* Inline Escalation Form to Generate Support Token */}
                      {showEscalateForm && (
                        <form
                          onSubmit={handleGenerateSuperAdminToken}
                          className="rounded-2xl border border-[#0B1F35]/15 bg-white p-3.5 space-y-2.5 shadow-sm"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-[#0B1F35] flex items-center gap-1.5">
                              <Ticket size={14} className="text-[var(--souq-gold)]" />
                              {isAr
                                ? "توليد توكن وتوصيل مباشر بـ SuperAdmin"
                                : "Generate SuperAdmin Support Token"}
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowEscalateForm(false)}
                              className="text-[#4A627A] hover:text-[#0B1F35] cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <input
                            value={escName}
                            onChange={(e) => setEscName(e.target.value)}
                            placeholder={isAr ? "اسمك الكامل" : "Your full name"}
                            required
                            className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0B1F35] outline-none focus:border-[#0B1F35]"
                          />
                          <input
                            value={escContact}
                            onChange={(e) => setEscContact(e.target.value)}
                            placeholder={
                              isAr
                                ? "رقم واتساب أو البريد الإلكتروني"
                                : "WhatsApp number or Email"
                            }
                            required
                            className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0B1F35] outline-none focus:border-[#0B1F35]"
                          />
                          <input
                            value={escSubject}
                            onChange={(e) => setEscSubject(e.target.value)}
                            placeholder={
                              isAr
                                ? "ملخص الاستفسار (اختياري)"
                                : "Short topic / issue (optional)"
                            }
                            className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0B1F35] outline-none focus:border-[#0B1F35]"
                          />
                          <button
                            type="submit"
                            disabled={escLoading}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F35] py-2.5 text-xs font-extrabold text-white hover:bg-[#193d63] disabled:opacity-60 cursor-pointer"
                          >
                            {escLoading ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Ticket size={14} />
                            )}
                            <span>
                              {isAr
                                ? "تأكيد وتوليد رقم التوكن الآن"
                                : "Generate Token & Connect Now"}
                            </span>
                          </button>
                        </form>
                      )}
                    </>
                  )}
                  <div ref={scrollEndRef} />
                </div>

                {/* Live Editable FAQ Quick-Questions Bar (shown in AI mode) */}
                {!liveTicket && faqItems.length > 0 && (
                  <div className="px-3 py-2 bg-white border-t border-[#0B1F35]/8 shrink-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-extrabold text-[#4A627A]">
                        {isAr ? "الأسئلة السريعة:" : "Quick FAQs:"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowEscalateForm(true)}
                        className="text-[10px] font-extrabold text-[#0B1F35] underline hover:opacity-75 cursor-pointer"
                      >
                        {isAr ? "تحدث مع SuperAdmin" : "Talk to SuperAdmin"}
                      </button>
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                      {faqItems.slice(0, 6).map((faq) => (
                        <button
                          key={faq.id}
                          type="button"
                          onClick={() => handleFaqChipClick(faq)}
                          className="shrink-0 max-w-[210px] truncate rounded-full bg-[#F1F6FA] hover:bg-[#0B1F35] hover:text-white text-[#0B1F35] border border-[#0B1F35]/10 px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                          title={isAr ? faq.titleAr : faq.titleEn}
                        >
                          {isAr ? faq.titleAr : faq.titleEn}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Message Composer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendAiMessage(input);
                  }}
                  className="flex items-center gap-2 p-3 bg-white border-t border-[#0B1F35]/10 shrink-0"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      liveTicket
                        ? isAr
                          ? "اكتب رسالتك المباشرة لـ SuperAdmin..."
                          : "Message SuperAdmin directly..."
                        : isAr
                          ? "اكتب سؤالك للمساعد الذكي..."
                          : "Ask AI support anything..."
                    }
                    className="flex-1 rounded-full bg-[#F4F7FA] border border-[#0B1F35]/12 px-4 py-2 text-xs text-[#0B1F35] outline-none focus:border-[#0B1F35]"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || sendingTicketMsg || !input.trim()}
                    aria-label="Send message"
                    className="h-9 w-9 shrink-0 rounded-full bg-[#0B1F35] text-white flex items-center justify-center hover:bg-[#193d63] disabled:opacity-40 transition cursor-pointer"
                  >
                    {aiLoading || sendingTicketMsg ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Send size={14} />
                    )}
                  </button>
                </form>
              </>
            )}

            {/* ================= TAB 2: SUPERADMIN LIVE TICKETS INBOX ================= */}
            {adminMode && supportChatTab === "inbox" && (
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAFCFE]">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-black text-[#0B1F35]">
                    {isAr
                      ? `تذاكر العملاء المباشرة (${adminTickets.length})`
                      : `Live Support Tokens (${adminTickets.length})`}
                  </div>
                  <button
                    type="button"
                    onClick={() => void fetchAdminInbox()}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0B1F35]/15 bg-white px-2 py-1 text-[11px] font-bold text-[#0B1F35] hover:bg-[#0B1F35]/5 cursor-pointer"
                  >
                    <RefreshCw size={11} className={adminTicketsLoading ? "animate-spin" : ""} />
                    <span>{isAr ? "تحديث" : "Refresh"}</span>
                  </button>
                </div>

                {adminTickets.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#0B1F35]/15 bg-white p-6 text-center text-xs text-[#4A627A]">
                    {isAr
                      ? "لا توجد تذاكر دعم مفتوحة حالياً. عند قيام أي زائر بتوليد توكن ستظهر هنا فوراً."
                      : "No active support tokens yet. When a visitor escalates or submits the Contact form, their live token appears here."}
                  </div>
                ) : (
                  <>
                    {/* Token Selector Strip */}
                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                      {adminTickets.map((t) => {
                        const active = selectedAdminTicket?.token === t.token;
                        return (
                          <button
                            key={t.token}
                            type="button"
                            onClick={() => setSelectedAdminToken(t.token)}
                            className={`shrink-0 rounded-xl px-2.5 py-1.5 text-start border transition cursor-pointer ${
                              active
                                ? "bg-[#0B1F35] text-white border-[#0B1F35]"
                                : "bg-white text-[#0B1F35] border-[#0B1F35]/12 hover:border-[#0B1F35]"
                            }`}
                          >
                            <div className="text-[11px] font-black">{t.token}</div>
                            <div
                              className={`text-[10px] truncate max-w-[120px] ${
                                active ? "text-white/75" : "text-[#4A627A]"
                              }`}
                            >
                              {t.customerName}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {selectedAdminTicket && (
                      <div className="rounded-2xl border border-[#0B1F35]/12 bg-white p-3 space-y-2.5">
                        <div className="flex items-start justify-between gap-2 border-b border-[#0B1F35]/8 pb-2">
                          <div className="min-w-0">
                            <div className="text-xs font-black text-[#0B1F35]">
                              {selectedAdminTicket.customerName} · {selectedAdminTicket.token}
                            </div>
                            <div className="text-[11px] text-[#4A627A] truncate">
                              {selectedAdminTicket.customerContact || "—"} ·{" "}
                              {selectedAdminTicket.subject}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                void handleAdminReply(selectedAdminTicket.token, {
                                  status:
                                    selectedAdminTicket.status === "resolved"
                                      ? "connected"
                                      : "resolved",
                                })
                              }
                              title={isAr ? "تبديل الحالة" : "Toggle Resolved"}
                              className="h-7 px-2 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-bold hover:bg-emerald-100 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <CheckCircle2 size={12} />
                              <span>
                                {selectedAdminTicket.status === "resolved"
                                  ? isAr
                                    ? "إعادة فتح"
                                    : "Reopen"
                                  : isAr
                                    ? "إنهاء"
                                    : "Resolve"}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                void handleAdminDeleteTicket(selectedAdminTicket.token)
                              }
                              aria-label="Delete ticket"
                              className="h-7 w-7 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>

                        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                          {selectedAdminTicket.messages.map((m) => (
                            <div
                              key={m.id}
                              className={`rounded-xl px-3 py-2 text-[11px] leading-relaxed whitespace-pre-line ${
                                m.sender === "superadmin"
                                  ? "bg-[#0B1F35] text-white"
                                  : m.sender === "system"
                                    ? "bg-[#F1F5F9] text-[#4A627A] text-center"
                                    : "bg-[#F8FAFC] text-[#0B1F35] border border-[#0B1F35]/10"
                              }`}
                            >
                              <div className="text-[9px] font-bold opacity-70 mb-0.5 uppercase">
                                {m.sender}
                              </div>
                              {m.text}
                            </div>
                          ))}
                        </div>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!adminReplyInput.trim()) return;
                            void handleAdminReply(selectedAdminTicket.token, {
                              message: adminReplyInput.trim(),
                              status: "connected",
                            });
                          }}
                          className="flex items-center gap-1.5 pt-1"
                        >
                          <input
                            value={adminReplyInput}
                            onChange={(e) => setAdminReplyInput(e.target.value)}
                            placeholder={
                              isAr ? "اكتب رد SuperAdmin المباشر..." : "Type live SuperAdmin reply..."
                            }
                            className="flex-1 rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0B1F35] outline-none focus:border-[#0B1F35]"
                          />
                          <button
                            type="submit"
                            disabled={adminReplySending || !adminReplyInput.trim()}
                            className="h-9 px-3 rounded-xl bg-[#0B1F35] text-white text-xs font-extrabold hover:bg-[#193d63] disabled:opacity-40 cursor-pointer"
                          >
                            {isAr ? "إرسال" : "Reply"}
                          </button>
                        </form>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* ================= TAB 3: SUPERADMIN QUICK FAQ MANAGER ================= */}
            {adminMode && supportChatTab === "faqs" && (
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAFCFE]">
                <form
                  onSubmit={handleSaveFaq}
                  className="rounded-2xl border border-[#0B1F35]/12 bg-white p-3 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#0B1F35]">
                      {editingFaqId
                        ? isAr
                          ? "تعديل سؤال شائع"
                          : "Edit FAQ Question"
                        : isAr
                          ? "إضافة سؤال شائع للدردشة والموقع"
                          : "Add Live FAQ (Chat + Site)"}
                    </span>
                    {editingFaqId && (
                      <button
                        type="button"
                        onClick={resetFaqForm}
                        className="text-[11px] font-bold text-[#4A627A] hover:text-[#0B1F35] cursor-pointer"
                      >
                        {isAr ? "إلغاء" : "Cancel"}
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      value={faqTagAr}
                      onChange={(e) => setFaqTagAr(e.target.value)}
                      placeholder={isAr ? "التصنيف (عربي)" : "Tag (Arabic)"}
                      className="rounded-lg border border-[#0B1F35]/15 bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] text-[#0B1F35]"
                    />
                    <input
                      value={faqTagEn}
                      onChange={(e) => setFaqTagEn(e.target.value)}
                      placeholder={isAr ? "التصنيف (EN)" : "Tag (English)"}
                      className="rounded-lg border border-[#0B1F35]/15 bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] text-[#0B1F35]"
                    />
                  </div>
                  <input
                    value={faqQAr}
                    onChange={(e) => setFaqQAr(e.target.value)}
                    placeholder={isAr ? "السؤال (عربي)" : "Question (Arabic)"}
                    className="w-full rounded-lg border border-[#0B1F35]/15 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0B1F35]"
                  />
                  <input
                    value={faqQEn}
                    onChange={(e) => setFaqQEn(e.target.value)}
                    placeholder={isAr ? "السؤال (English)" : "Question (English)"}
                    className="w-full rounded-lg border border-[#0B1F35]/15 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0B1F35]"
                  />
                  <textarea
                    value={faqAAr}
                    onChange={(e) => setFaqAAr(e.target.value)}
                    rows={2}
                    placeholder={isAr ? "الإجابة (عربي)" : "Answer (Arabic)"}
                    className="w-full rounded-lg border border-[#0B1F35]/15 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0B1F35]"
                  />
                  <textarea
                    value={faqAEn}
                    onChange={(e) => setFaqAEn(e.target.value)}
                    rows={2}
                    placeholder={isAr ? "الإجابة (English)" : "Answer (English)"}
                    className="w-full rounded-lg border border-[#0B1F35]/15 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0B1F35]"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1F35] py-2 text-xs font-extrabold text-white hover:bg-[#193d63] cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>
                      {editingFaqId
                        ? isAr
                          ? "حفظ التعديلات فوراً"
                          : "Save FAQ Update"
                        : isAr
                          ? "إضافة السؤال الآن"
                          : "Add FAQ Now"}
                    </span>
                  </button>
                </form>

                <div className="space-y-2">
                  {faqItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#0B1F35]/10 bg-white p-2.5 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#0B1F35] line-clamp-2">
                          {isAr ? item.titleAr : item.titleEn}
                        </div>
                        <div className="text-[11px] text-[#4A627A] line-clamp-2 mt-0.5">
                          {isAr ? item.bodyAr : item.bodyEn}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditFaq(item)}
                          aria-label="Edit FAQ"
                          className="h-7 w-7 rounded-lg bg-[#F1F5F9] text-[#0B1F35] hover:bg-[#0B1F35] hover:text-white flex items-center justify-center cursor-pointer"
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            removeManagedPageItem("faqPage", item.id);
                            notify(isAr ? "تم حذف السؤال" : "FAQ removed", "info");
                          }}
                          aria-label="Delete FAQ"
                          className="h-7 w-7 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
