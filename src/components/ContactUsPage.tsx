"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Headphones,
  HelpCircle,
  Inbox,
  LayoutTemplate,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  PhoneCall,
  Plus,
  RotateCcw,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trash2,
  X,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import {
  CURATED_IMAGES,
  useStoreCustomizer,
  type PageContentItem,
  type PageLayoutVariant,
} from "@/lib/storeCustomizer";
import type { SupportTicket } from "@/lib/supportTicketsStore";
import { InnerPageBanner } from "./InnerPageBanner";

const ACTIVE_TICKET_STORAGE_KEY = "souq_point_active_support_token_v1";

function sanitizeWaDigits(num: string): string {
  const digits = num.replace(/[^\d]/g, "");
  return digits || "966500000000";
}

function sanitizeTelHref(num: string): string {
  const cleaned = num.replace(/[^\d+]/g, "");
  return cleaned || "+966500000000";
}

export default function ContactUsPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const {
    config,
    adminMode,
    updateContactConfig,
    resetContactConfig,
    openSupportChat,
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

  // Contact Form -> Real Support Ticket with Token Generation
  const [name, setName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<SupportTicket | null>(null);
  const [copiedToken, setCopiedToken] = useState(false);

  // FAQ Search & Accordion
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0]?.id ?? null);

  // SuperAdmin FAQ Inline CRUD State
  const [faqEditorOpen, setFaqEditorOpen] = useState(false);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [fTagAr, setFTagAr] = useState("");
  const [fTagEn, setFTagEn] = useState("");
  const [fQAr, setFQAr] = useState("");
  const [fQEn, setFQEn] = useState("");
  const [fAAr, setFAAr] = useState("");
  const [fAEn, setFAEn] = useState("");

  // SuperAdmin On-page Contact Customizer Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return faqItems;
    return faqItems.filter((item) => {
      const hay = `${item.titleAr} ${item.titleEn} ${item.bodyAr} ${item.bodyEn} ${item.tagAr} ${item.tagEn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [faqItems, faqQuery]);

  const waHref = `https://wa.me/${sanitizeWaDigits(contact.whatsappNumber)}?text=${encodeURIComponent(
    isAr ? contact.whatsappPrefillAr : contact.whatsappPrefillEn,
  )}`;
  const telHref = `tel:${sanitizeTelHref(contact.phoneNumber)}`;
  const mailHref = `mailto:${contact.emailAddress.trim() || "support@souqpoint.sa"}`;

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !name.trim() || !customerContact.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/support-tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          customerName: name.trim(),
          customerContact: customerContact.trim(),
          locale,
          subject:
            subject.trim() ||
            (isAr ? "رسالة جديدة من صفحة التواصل" : "New Contact Page Inquiry"),
          source: "contact_form",
          initialMessage: message.trim(),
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
            (isAr ? "تعذر إنشاء تذكرة الدعم، حاول مرة أخرى." : "Could not create support ticket."),
          "alert",
        );
        return;
      }

      setCreatedTicket(data.ticket);
      try {
        window.localStorage.setItem(
          ACTIVE_TICKET_STORAGE_KEY,
          JSON.stringify({ token: data.ticket.token, secret: data.customerSecret }),
        );
      } catch {
        // ignore storage errors
      }
      setName("");
      setCustomerContact("");
      setSubject("");
      setMessage("");
      notify(
        isAr
          ? `تم توليد توكن الدعم ${data.ticket.token} بنجاح`
          : `Support Token ${data.ticket.token} generated successfully`,
        "success",
      );
    } catch {
      notify(
        isAr ? "حدث خطأ في الاتصال، حاول مجدداً." : "Network error. Please try again.",
        "alert",
      );
    } finally {
      setSubmitting(false);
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

  const openFaqAdd = () => {
    setEditingFaqId(null);
    setFTagAr("");
    setFTagEn("");
    setFQAr("");
    setFQEn("");
    setFAAr("");
    setFAEn("");
    setFaqEditorOpen(true);
  };

  const openFaqEdit = (item: PageContentItem) => {
    setEditingFaqId(item.id);
    setFTagAr(item.tagAr);
    setFTagEn(item.tagEn);
    setFQAr(item.titleAr);
    setFQEn(item.titleEn);
    setFAAr(item.bodyAr);
    setFAEn(item.bodyEn);
    setFaqEditorOpen(true);
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    const qAr = fQAr.trim() || fQEn.trim();
    const qEn = fQEn.trim() || fQAr.trim();
    const aAr = fAAr.trim() || fAEn.trim();
    const aEn = fAEn.trim() || fAAr.trim();
    if (!qAr || !aAr) return;

    const payload = {
      tagAr: fTagAr.trim() || "الدعم والتواصل",
      tagEn: fTagEn.trim() || "Support & Contact",
      titleAr: qAr,
      titleEn: qEn,
      bodyAr: aAr,
      bodyEn: aEn,
    };

    if (editingFaqId) {
      updateManagedPageItem("faqPage", editingFaqId, payload);
      notify(
        isAr ? "تم تحديث السؤال فوراً في الصفحة والدردشة" : "FAQ updated live across page & AI chat",
        "success",
      );
    } else {
      addManagedPageItem("faqPage", payload);
      notify(
        isAr ? "تمت إضافة السؤال الجديد بنجاح" : "New FAQ added to page & AI chat",
        "success",
      );
    }
    setFaqEditorOpen(false);
    setEditingFaqId(null);
  };

  const channelCards = [
    contact.whatsappEnabled
      ? {
          id: "whatsapp",
          icon: MessageCircle,
          accentBg: "bg-[#ECFDF3]",
          accentText: "text-[#15803D]",
          label: isAr ? contact.whatsappLabelAr : contact.whatsappLabelEn,
          value: contact.whatsappNumber,
          desc: isAr ? contact.whatsappDescAr : contact.whatsappDescEn,
          cta: isAr ? "ابدأ محادثة واتساب" : "Message on WhatsApp",
          href: waHref,
          external: true,
        }
      : null,
    contact.phoneEnabled
      ? {
          id: "phone",
          icon: PhoneCall,
          accentBg: "bg-[#EFF6FF]",
          accentText: "text-[#1D4ED8]",
          label: isAr ? contact.phoneLabelAr : contact.phoneLabelEn,
          value: contact.phoneNumber,
          desc: isAr ? contact.phoneDescAr : contact.phoneDescEn,
          cta: isAr ? "اتصل الآن مباشرة" : "Call Now Directly",
          href: telHref,
          external: false,
        }
      : null,
    contact.emailEnabled
      ? {
          id: "email",
          icon: Mail,
          accentBg: "bg-[#FEF9EC]",
          accentText: "text-[#9A7426]",
          label: isAr ? contact.emailLabelAr : contact.emailLabelEn,
          value: contact.emailAddress,
          desc: isAr ? contact.emailDescAr : contact.emailDescEn,
          cta: isAr ? "أرسل بريد إلكتروني" : "Send Support Email",
          href: mailHref,
          external: false,
        }
      : null,
  ].filter(Boolean) as Array<{
    id: string;
    icon: typeof MessageCircle;
    accentBg: string;
    accentText: string;
    label: string;
    value: string;
    desc: string;
    cta: string;
    href: string;
    external: boolean;
  }>;

  const TicketFormCard = (
    <div className="rounded-3xl border border-[#0B1F35]/12 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--souq-gold)]">
            {isAr ? "تذكرة دعم فورية · Token" : "Instant Support Ticket · Token"}
          </p>
          <h2 className="mt-1 text-2xl font-black text-[#0B1F35]">
            {isAr ? "أرسل رسالتك أو احجز اتصالاً فورياً" : "Send a Message & Generate Support Token"}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => openSupportChat("chat")}
          className="inline-flex items-center gap-2 rounded-full bg-[#F1F6FA] hover:bg-[#0B1F35] hover:text-white text-[#0B1F35] px-4 py-2 text-xs font-extrabold transition cursor-pointer whitespace-nowrap"
        >
          <Sparkles size={14} />
          <span>{isAr ? "الدردشة الذكية المباشرة" : "Open Live AI Chat"}</span>
        </button>
      </div>

      {createdTicket ? (
        <div className="rounded-2xl border border-emerald-200 bg-[#F4FBF7] p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Ticket size={22} />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#0B1F35]">
                {isAr
                  ? "تم استلام طلبك وتوليد رقم التذكرة بنجاح!"
                  : "Request Received — Your Live Support Token is Ready!"}
              </h3>
              <p className="mt-1 text-sm text-[#263F59]">
                {isAr
                  ? "احتفظ برقم التوكن أدناه لمتابعة الرد المباشر من فريق SuperAdmin داخل الدردشة الحية أو عبر واتساب."
                  : "Keep your Support Token below to chat live with SuperAdmin inside the support widget or hand off directly on WhatsApp."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-[#0B1F35]/12 px-4 py-3.5">
            <div>
              <div className="text-[11px] font-bold text-[#4A627A]">
                {isAr ? "رقم التذكرة (Support Token)" : "Support Token ID"}
              </div>
              <div className="text-xl font-black tracking-wider text-[#0B1F35]">
                {createdTicket.token}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopyToken(createdTicket.token)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F35] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#193d63] cursor-pointer"
            >
              {copiedToken ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedToken ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ التوكن" : "Copy Token"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => openSupportChat("chat")}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F35] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#193d63] transition cursor-pointer"
            >
              <Headphones size={15} />
              <span>
                {isAr ? "افتح محادثة SuperAdmin الحية الآن" : "Open Live SuperAdmin Chat Thread"}
              </span>
            </button>
            <a
              href={`https://wa.me/${sanitizeWaDigits(contact.whatsappNumber)}?text=${encodeURIComponent(
                isAr
                  ? `مرحباً SuperAdmin، رقم تذكرة الدعم الخاصة بي: ${createdTicket.token}`
                  : `Hello SuperAdmin, my Support Token is: ${createdTicket.token}`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#15803D] transition"
            >
              <MessageCircle size={15} />
              <span>{isAr ? "متابعة عبر واتساب بالتوكن" : "Continue on WhatsApp"}</span>
            </a>
            <button
              type="button"
              onClick={() => setCreatedTicket(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F35]/15 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B1F35] hover:bg-[#0B1F35]/5 cursor-pointer"
            >
              <span>{isAr ? "إرسال طلب آخر" : "Send Another Inquiry"}</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmitTicket} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-extrabold text-[#0B1F35]">
                {isAr ? "الاسم الكامل *" : "Full Name *"}
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder={isAr ? "مثال: عبدالله القحطاني" : "e.g. Abdullah Al-Qahtani"}
                className="w-full rounded-2xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F35] outline-none focus:border-[#0B1F35] focus:bg-white transition"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-extrabold text-[#0B1F35]">
                {isAr ? "رقم الواتساب أو البريد الإلكتروني *" : "WhatsApp Number or Email *"}
              </span>
              <input
                value={customerContact}
                onChange={(e) => setCustomerContact(e.target.value)}
                required
                placeholder={isAr ? "+966 5X XXX XXXX أو email@store.sa" : "+966 5X XXX XXXX or email@store.sa"}
                className="w-full rounded-2xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F35] outline-none focus:border-[#0B1F35] focus:bg-white transition"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-extrabold text-[#0B1F35]">
              {isAr ? "موضوع التواصل" : "Subject / Topic"}
            </span>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={
                isAr
                  ? "تفعيل الباقة، ربط مدى وتمارا، استشارة فنية..."
                  : "Plan activation, Mada & Tamara setup, technical help..."
              }
              className="w-full rounded-2xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F35] outline-none focus:border-[#0B1F35] focus:bg-white transition"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-extrabold text-[#0B1F35]">
              {isAr ? "تفاصيل استفسارك *" : "Message Details *"}
            </span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              placeholder={
                isAr
                  ? "اكتب تفاصيل طلبك وسنولّد لك رقم تذكرة (Token) فوري للمتابعة المباشرة مع SuperAdmin..."
                  : "Describe how we can help — we will generate an instant Support Token for direct SuperAdmin follow-up..."
              }
              className="w-full rounded-2xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F35] outline-none focus:border-[#0B1F35] focus:bg-white transition"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs font-semibold text-[#4A627A] flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
              {isAr ? contact.responseSlaAr : contact.responseSlaEn}
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F35] px-7 py-3.5 text-sm font-extrabold text-white hover:bg-[#193d63] disabled:opacity-60 transition cursor-pointer whitespace-nowrap"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              <span>
                {isAr ? "إرسال وتوليد رقم تذكرة (Token)" : "Submit & Generate Support Token"}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );

  const LiveSupportDeskCard = (
    <div className="rounded-3xl bg-[#0B1F35] text-white p-6 sm:p-7 space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-2xl bg-[var(--souq-gold)] text-[#0B1F35] flex items-center justify-center shrink-0">
          <Headphones size={22} />
        </div>
        <div>
          <h3 className="text-lg font-black">
            {isAr ? "الدعم الذكي + تصعيد فوري لـ SuperAdmin" : "Live AI Chat + Direct SuperAdmin Escalation"}
          </h3>
          <p className="text-xs text-white/75">
            {isAr
              ? "إجابات ذكية فورية، أو توليد Token والاتصال مباشرة بالإدارة العليا"
              : "Instant AI answers grounded in live FAQs, or generate a Token to speak with SuperAdmin"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/85 pt-1">
        <div className="rounded-2xl bg-white/8 border border-white/10 p-3.5 flex items-start gap-2.5">
          <MapPin size={16} className="text-[var(--souq-gold)] shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-white">
              {isAr ? contact.officeLabelAr : contact.officeLabelEn}
            </div>
            <div className="mt-0.5 text-white/75">
              {isAr ? contact.officeAddressAr : contact.officeAddressEn}
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-white/8 border border-white/10 p-3.5 flex items-start gap-2.5">
          <Clock size={16} className="text-[var(--souq-gold)] shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-white">{isAr ? "ساعات العمل" : "Working Hours"}</div>
            <div className="mt-0.5 text-white/75">{isAr ? contact.hoursAr : contact.hoursEn}</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => openSupportChat("chat")}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--souq-gold)] text-[#0B1F35] px-5 py-2.5 text-xs font-black hover:brightness-105 transition cursor-pointer whitespace-nowrap"
        >
          <Sparkles size={14} />
          <span>{isAr ? "ابدأ المحادثة الحية الآن" : "Launch Live Support Chat"}</span>
        </button>
        {adminMode && (
          <button
            type="button"
            onClick={() => openSupportChat("inbox")}
            className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 text-white px-4 py-2.5 text-xs font-extrabold transition cursor-pointer whitespace-nowrap"
          >
            <Inbox size={14} />
            <span>{isAr ? "صندوق تذاكر SuperAdmin" : "SuperAdmin Tickets Inbox"}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor:
          contact.bgColor || (config.pageBgColor || config.pageBgImage ? "transparent" : "#FFFFFF"),
        color: contact.textColor || "#0B1F35",
      }}
    >
      {/* ================= EDITORIAL HERO BANNER ================= */}
      <InnerPageBanner
        locale={locale}
        image={contact.heroImage || "/images/souq-onboarding.webp"}
        breadcrumbLabel={isAr ? "تواصل معنا" : "Contact Us"}
        eyebrow={isAr ? contact.eyebrowAr : contact.eyebrowEn}
        eyebrowIcon={<Headphones size={15} />}
        title={isAr ? contact.titleAr : contact.titleEn}
        subtitle={isAr ? contact.subtitleAr : contact.subtitleEn}
        bottomSlot={
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openSupportChat("chat")}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--souq-gold)] text-[#0B1F35] px-6 py-3 text-sm font-black hover:brightness-105 transition cursor-pointer whitespace-nowrap"
              >
                <Headphones size={17} />
                <span>{isAr ? "ابدأ الدردشة الذكية / SuperAdmin" : "Start Live AI & SuperAdmin Chat"}</span>
              </button>
              {contact.whatsappEnabled && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] text-white px-6 py-3 text-sm font-extrabold hover:bg-[#15803D] transition whitespace-nowrap"
                >
                  <MessageCircle size={17} />
                  <span>{isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}</span>
                </a>
              )}
              {contact.phoneEnabled && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 text-white px-5 py-3 text-sm font-extrabold backdrop-blur-sm hover:bg-white/20 transition whitespace-nowrap"
                >
                  <PhoneCall size={16} />
                  <span dir="ltr">{contact.phoneNumber}</span>
                </a>
              )}
            </div>

            {/* SuperAdmin Live Control Bar (Strictly Hidden from Regular Visitors) */}
            {adminMode && (
              <div className="rounded-2xl border border-white/20 bg-[#081526]/75 backdrop-blur-md p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-[var(--souq-gold)] px-2">
                    <ShieldCheck size={15} />
                    <span>{isAr ? "لوحة تحكم SuperAdmin لصفحة التواصل:" : "SuperAdmin Contact Controls:"}</span>
                  </span>
                  {(["layout1", "layout2", "layout3"] as PageLayoutVariant[]).map((variant, idx) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => updateContactConfig({ layout: variant })}
                      className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                        contact.layout === variant
                          ? "bg-white text-[#0B1F35]"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {isAr ? `تصميم 0${idx + 1}` : `Design 0${idx + 1}`}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--souq-gold)] text-[#0B1F35] px-3.5 py-2 text-xs font-black hover:brightness-105 cursor-pointer"
                  >
                    <Settings2 size={14} />
                    <span>{isAr ? "تخصيص القنوات والنصوص" : "Customize Channels & Text"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openSupportChat("inbox")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white text-[#0B1F35] px-3.5 py-2 text-xs font-black hover:bg-white/90 cursor-pointer"
                  >
                    <Inbox size={14} />
                    <span>{isAr ? "صندوق التذاكر (Tokens)" : "Support Tokens Inbox"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={openFaqAdd}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white px-3.5 py-2 text-xs font-extrabold cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>{isAr ? "إضافة سؤال FAQ" : "Add FAQ"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        }
      />

      {/* ================= DYNAMIC CONTACT CONTENT (3 SWITCHABLE DESIGNS) ================= */}
      <section className="souq-container py-14 sm:py-16">
        {contact.layout === "layout1" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Channels + Live Support Desk */}
            <div className="lg:col-span-5 space-y-4">
              {channelCards.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className="group block rounded-3xl border border-[#0B1F35]/12 bg-white p-5 hover:border-[#0B1F35] hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`h-12 w-12 rounded-2xl ${ch.accentBg} ${ch.accentText} flex items-center justify-center shrink-0`}
                        >
                          <Icon size={22} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-black text-[#0B1F35]">{ch.label}</h3>
                          <div
                            dir="ltr"
                            className={`mt-0.5 text-sm font-extrabold text-[var(--souq-primary)] truncate ${
                              isAr ? "text-right" : "text-left"
                            }`}
                          >
                            {ch.value}
                          </div>
                          <p className="mt-1 text-xs text-[#4A627A] leading-relaxed">{ch.desc}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[#4A627A] group-hover:text-[#0B1F35] shrink-0 transition"
                      />
                    </div>
                  </a>
                );
              })}
              {LiveSupportDeskCard}
            </div>

            {/* Right: Direct Ticket Form */}
            <div className="lg:col-span-7">{TicketFormCard}</div>
          </div>
        )}

        {contact.layout === "layout2" && (
          <div className="space-y-10">
            {/* Top 3-Column Channel Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {channelCards.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className="group rounded-3xl border border-[#0B1F35]/12 bg-white p-6 hover:border-[#0B1F35] hover:shadow-md transition flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div
                        className={`h-12 w-12 rounded-2xl ${ch.accentBg} ${ch.accentText} flex items-center justify-center`}
                      >
                        <Icon size={23} />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-[#0B1F35]">{ch.label}</h3>
                        <p className="mt-1 text-xs text-[#4A627A] leading-relaxed">{ch.desc}</p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#0B1F35]/8 flex items-center justify-between gap-2">
                      <span dir="ltr" className="text-sm font-black text-[#0B1F35] truncate">
                        {ch.value}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--souq-primary)] shrink-0">
                        {ch.cta}
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Bottom Split: Form + Live Support Desk */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">{TicketFormCard}</div>
              <div className="lg:col-span-5">{LiveSupportDeskCard}</div>
            </div>
          </div>
        )}

        {contact.layout === "layout3" && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {channelCards.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className="rounded-2xl border border-[#0B1F35]/12 bg-[#FAFCFE] p-5 text-center hover:border-[#0B1F35] hover:bg-white transition space-y-2.5"
                  >
                    <div
                      className={`mx-auto h-11 w-11 rounded-2xl ${ch.accentBg} ${ch.accentText} flex items-center justify-center`}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="text-sm font-black text-[#0B1F35]">{ch.label}</div>
                    <div dir="ltr" className="text-xs font-extrabold text-[#263F59] truncate">
                      {ch.value}
                    </div>
                  </a>
                );
              })}
            </div>
            {TicketFormCard}
            {LiveSupportDeskCard}
          </div>
        )}
      </section>

      {/* ================= LIVE EDITABLE FAQ SECTION (SYNCED WITH AI CHAT & /FAQ) ================= */}
      <section className="border-t border-[#0B1F35]/10 bg-[#FAFCFE] py-14 sm:py-16">
        <div className="souq-container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--souq-gold)] flex items-center gap-1.5">
                <HelpCircle size={14} />
                <span>
                  {isAr ? "قاعدة المعرفة والأسئلة الشائعة" : "Live Support FAQ Knowledge Base"}
                </span>
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-[#0B1F35]">
                {isAr
                  ? "أسئلة متكررة مرتبطة مباشرة بالمساعد الذكي"
                  : "Frequently Asked Questions Synced With AI Support"}
              </h2>
              <p className="mt-1.5 text-sm text-[#4A627A]">
                {isAr
                  ? "أي سؤال أو إجابة يتم إضافتها أو تعديلها هنا تنعكس فوراً في صفحة الأسئلة الشائعة وداخل محادثة الدعم الذكي."
                  : "Every answer here stays automatically synchronized with the FAQ page and the live AI Support assistant."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search
                  size={15}
                  className={`absolute top-1/2 -translate-y-1/2 text-[#4A627A] ${
                    isAr ? "right-3.5" : "left-3.5"
                  }`}
                />
                <input
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder={isAr ? "ابحث في الأسئلة..." : "Search FAQs..."}
                  className={`rounded-full border border-[#0B1F35]/15 bg-white py-2.5 text-xs font-semibold text-[#0B1F35] outline-none focus:border-[#0B1F35] w-56 ${
                    isAr ? "pr-9 pl-4" : "pl-9 pr-4"
                  }`}
                />
              </div>
              <Link
                href={`/${locale}/faq`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F35]/15 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B1F35] hover:border-[#0B1F35] transition whitespace-nowrap"
              >
                <span>{isAr ? "عرض كل الأسئلة" : "Full FAQ Page"}</span>
                <ArrowUpRight size={14} />
              </Link>
              {adminMode && (
                <button
                  type="button"
                  onClick={openFaqAdd}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F35] text-white px-4 py-2.5 text-xs font-extrabold hover:bg-[#193d63] cursor-pointer whitespace-nowrap"
                >
                  <Plus size={14} />
                  <span>{isAr ? "إضافة سؤال جديد" : "Add FAQ Question"}</span>
                </button>
              )}
            </div>
          </div>

          {/* SuperAdmin Inline FAQ Add/Edit Card */}
          {adminMode && faqEditorOpen && (
            <form
              onSubmit={handleSaveFaq}
              className="mb-8 rounded-3xl border border-[#0B1F35]/20 bg-white p-6 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-[#0B1F35]">
                  {editingFaqId
                    ? isAr
                      ? "تعديل السؤال والإجابة"
                      : "Update FAQ Question & Answer"
                    : isAr
                      ? "إضافة سؤال شائع جديد (ينعكس في الدردشة والموقع)"
                      : "Add New Live FAQ (Syncs to Chat & Site)"}
                </h3>
                <button
                  type="button"
                  onClick={() => setFaqEditorOpen(false)}
                  className="h-8 w-8 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#0B1F35] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={fTagAr}
                  onChange={(e) => setFTagAr(e.target.value)}
                  placeholder={isAr ? "التصنيف بالعربية (مثال: الدفع)" : "Arabic Tag (e.g. Payments)"}
                  className="rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#0B1F35]"
                />
                <input
                  value={fTagEn}
                  onChange={(e) => setFTagEn(e.target.value)}
                  placeholder={isAr ? "التصنيف بالإنجليزية" : "English Tag"}
                  className="rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#0B1F35]"
                />
                <input
                  value={fQAr}
                  onChange={(e) => setFQAr(e.target.value)}
                  placeholder={isAr ? "نص السؤال بالعربية *" : "Question in Arabic *"}
                  className="rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1F35]"
                />
                <input
                  value={fQEn}
                  onChange={(e) => setFQEn(e.target.value)}
                  placeholder={isAr ? "نص السؤال بالإنجليزية *" : "Question in English *"}
                  className="rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1F35]"
                />
                <textarea
                  value={fAAr}
                  onChange={(e) => setFAAr(e.target.value)}
                  rows={3}
                  placeholder={isAr ? "الإجابة بالعربية *" : "Answer in Arabic *"}
                  className="rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1F35]"
                />
                <textarea
                  value={fAEn}
                  onChange={(e) => setFAEn(e.target.value)}
                  rows={3}
                  placeholder={isAr ? "الإجابة بالإنجليزية *" : "Answer in English *"}
                  className="rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1F35]"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFaqEditorOpen(false)}
                  className="rounded-full border border-[#0B1F35]/15 px-5 py-2 text-xs font-extrabold text-[#0B1F35] cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#0B1F35] px-6 py-2 text-xs font-extrabold text-white hover:bg-[#193d63] cursor-pointer"
                >
                  {editingFaqId
                    ? isAr
                      ? "حفظ التعديل"
                      : "Save Changes"
                    : isAr
                      ? "نشر السؤال الآن"
                      : "Publish FAQ Now"}
                </button>
              </div>
            </form>
          )}

          {/* FAQ Accordion List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#0B1F35]/12 bg-white overflow-hidden transition hover:border-[#0B1F35]/30"
                >
                  <div className="flex items-start justify-between gap-3 p-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex-1 text-start cursor-pointer"
                    >
                      <div className="text-[11px] font-extrabold text-[var(--souq-gold)]">
                        {isAr ? item.tagAr : item.tagEn}
                      </div>
                      <h3 className="mt-1 text-base font-black text-[#0B1F35] leading-snug">
                        {isAr ? item.titleAr : item.titleEn}
                      </h3>
                    </button>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {adminMode && (
                        <>
                          <button
                            type="button"
                            onClick={() => openFaqEdit(item)}
                            aria-label="Edit FAQ"
                            className="h-8 w-8 rounded-lg bg-[#F1F5F9] text-[#0B1F35] hover:bg-[#0B1F35] hover:text-white flex items-center justify-center transition cursor-pointer"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              removeManagedPageItem("faqPage", item.id);
                              notify(isAr ? "تم حذف السؤال" : "FAQ removed", "info");
                            }}
                            aria-label="Delete FAQ"
                            className="h-8 w-8 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-label="Toggle answer"
                        className="h-8 w-8 rounded-full bg-[#F4F7FA] text-[#0B1F35] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-sm text-[#263F59] leading-relaxed border-t border-[#0B1F35]/6">
                      <p className="pt-3">{isAr ? item.bodyAr : item.bodyEn}</p>
                      {(isAr ? item.highlightAr : item.highlightEn) && (
                        <p className="mt-2.5 text-xs font-extrabold text-[#0B1F35] bg-[#F4F8FB] rounded-xl px-3.5 py-2">
                          {isAr ? item.highlightAr : item.highlightEn}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SUPERADMIN LIVE CUSTOMIZER DRAWER (CONTACT & CHANNELS) ================= */}
      <AnimatePresence>
        {adminMode && drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#0B1F35]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: isAr ? -420 : 420 }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? -420 : 420 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className={`fixed top-0 bottom-0 z-50 w-[min(94vw,430px)] bg-white text-[#0B1F35] shadow-2xl flex flex-col ${
                isAr ? "left-0" : "right-0"
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[#0B1F35]/10 bg-[#0B1F35] text-white">
                <div className="flex items-center gap-2">
                  <LayoutTemplate size={18} className="text-[var(--souq-gold)]" />
                  <div>
                    <div className="text-sm font-black">
                      {isAr ? "تخصيص صفحة التواصل والدردشة" : "Customize Contact & Live Chat"}
                    </div>
                    <div className="text-[11px] text-white/75">
                      {isAr ? "تحديث فوري على الواتساب، الهاتف، البريد، والـ AI" : "Live updates to WhatsApp, Phone, Email & AI Chat"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Layout Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-[#4A627A]">
                    {isAr ? "تصميم الصفحة (٣ قوالب)" : "Page Design (3 Layouts)"}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["layout1", "layout2", "layout3"] as PageLayoutVariant[]).map((v, i) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => updateContactConfig({ layout: v })}
                        className={`rounded-xl py-2.5 text-xs font-extrabold border transition cursor-pointer ${
                          contact.layout === v
                            ? "bg-[#0B1F35] text-white border-[#0B1F35]"
                            : "bg-[#F8FAFC] text-[#0B1F35] border-[#0B1F35]/15"
                        }`}
                      >
                        {isAr ? `تصميم 0${i + 1}` : `Design 0${i + 1}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Page Background & Text Colors */}
                <div className="grid grid-cols-2 gap-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <label className="space-y-1">
                    <span className="block text-[11px] font-black text-[#4A627A]">
                      {isAr ? "لون خلفية الصفحة (BG)" : "Page Background"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={contact.bgColor || "#FFFFFF"}
                        onChange={(e) => updateContactConfig({ bgColor: e.target.value })}
                        className="h-8 w-10 cursor-pointer rounded-lg border border-[#0B1F35]/15"
                      />
                      <button
                        type="button"
                        onClick={() => updateContactConfig({ bgColor: "" })}
                        className="rounded-lg border border-[#0B1F35]/15 px-2 py-1 text-[10px] font-bold text-[#4A627A]"
                      >
                        {isAr ? "أبيض" : "Reset"}
                      </button>
                    </div>
                  </label>
                  <label className="space-y-1">
                    <span className="block text-[11px] font-black text-[#4A627A]">
                      {isAr ? "لون النص (Text)" : "Page Text Color"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={contact.textColor || "#0B1F35"}
                        onChange={(e) => updateContactConfig({ textColor: e.target.value })}
                        className="h-8 w-10 cursor-pointer rounded-lg border border-[#0B1F35]/15"
                      />
                      <button
                        type="button"
                        onClick={() => updateContactConfig({ textColor: "" })}
                        className="rounded-lg border border-[#0B1F35]/15 px-2 py-1 text-[10px] font-bold text-[#4A627A]"
                      >
                        {isAr ? "داكن" : "Reset"}
                      </button>
                    </div>
                  </label>
                </div>

                {/* Hero Banner Content */}
                <div className="space-y-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <div className="text-xs font-black uppercase text-[#4A627A]">
                    {isAr ? "البانر الرئيسي (Hero)" : "Hero Banner"}
                  </div>
                  <input
                    value={contact.titleAr}
                    onChange={(e) => updateContactConfig({ titleAr: e.target.value })}
                    placeholder="العنوان بالعربية"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.titleEn}
                    onChange={(e) => updateContactConfig({ titleEn: e.target.value })}
                    placeholder="English Headline"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <textarea
                    value={contact.subtitleAr}
                    onChange={(e) => updateContactConfig({ subtitleAr: e.target.value })}
                    rows={2}
                    placeholder="الوصف بالعربية"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <textarea
                    value={contact.subtitleEn}
                    onChange={(e) => updateContactConfig({ subtitleEn: e.target.value })}
                    rows={2}
                    placeholder="English Subtitle"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {CURATED_IMAGES.slice(0, 6).map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => updateContactConfig({ heroImage: img.src })}
                        className={`relative h-14 rounded-xl overflow-hidden border-2 cursor-pointer ${
                          contact.heroImage === img.src
                            ? "border-[var(--souq-gold)]"
                            : "border-transparent"
                        }`}
                      >
                        <Image
                          src={img.src}
                          alt={img.labelEn}
                          fill
                          sizes="120px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* WhatsApp Channel */}
                <div className="space-y-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#15803D]">
                      {isAr ? "قناة واتساب (WhatsApp)" : "WhatsApp Channel"}
                    </span>
                    <input
                      type="checkbox"
                      checked={contact.whatsappEnabled}
                      onChange={(e) => updateContactConfig({ whatsappEnabled: e.target.checked })}
                      className="h-4 w-4 accent-[#0B1F35] cursor-pointer"
                    />
                  </div>
                  <input
                    value={contact.whatsappNumber}
                    onChange={(e) => updateContactConfig({ whatsappNumber: e.target.value })}
                    placeholder="+966500000000"
                    dir="ltr"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.whatsappPrefillAr}
                    onChange={(e) => updateContactConfig({ whatsappPrefillAr: e.target.value })}
                    placeholder="رسالة واتساب التلقائية (عربي)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.whatsappPrefillEn}
                    onChange={(e) => updateContactConfig({ whatsappPrefillEn: e.target.value })}
                    placeholder="WhatsApp Prefilled Message (EN)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                </div>

                {/* Phone Call Channel */}
                <div className="space-y-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#1D4ED8]">
                      {isAr ? "قناة الاتصال الهاتفي (Phone Call)" : "Phone Call Channel"}
                    </span>
                    <input
                      type="checkbox"
                      checked={contact.phoneEnabled}
                      onChange={(e) => updateContactConfig({ phoneEnabled: e.target.checked })}
                      className="h-4 w-4 accent-[#0B1F35] cursor-pointer"
                    />
                  </div>
                  <input
                    value={contact.phoneNumber}
                    onChange={(e) => updateContactConfig({ phoneNumber: e.target.value })}
                    placeholder="+966500000000"
                    dir="ltr"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                </div>

                {/* Email Channel */}
                <div className="space-y-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#9A7426]">
                      {isAr ? "قناة البريد الإلكتروني (Email)" : "Email Channel"}
                    </span>
                    <input
                      type="checkbox"
                      checked={contact.emailEnabled}
                      onChange={(e) => updateContactConfig({ emailEnabled: e.target.checked })}
                      className="h-4 w-4 accent-[#0B1F35] cursor-pointer"
                    />
                  </div>
                  <input
                    value={contact.emailAddress}
                    onChange={(e) => updateContactConfig({ emailAddress: e.target.value })}
                    placeholder="support@souqpoint.sa"
                    dir="ltr"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                </div>

                {/* Office & Hours */}
                <div className="space-y-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <div className="text-xs font-black uppercase text-[#4A627A]">
                    {isAr ? "المقر وساعات العمل" : "Office & Hours"}
                  </div>
                  <input
                    value={contact.officeAddressAr}
                    onChange={(e) => updateContactConfig({ officeAddressAr: e.target.value })}
                    placeholder="العنوان بالعربية"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.officeAddressEn}
                    onChange={(e) => updateContactConfig({ officeAddressEn: e.target.value })}
                    placeholder="Office Address (EN)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.hoursAr}
                    onChange={(e) => updateContactConfig({ hoursAr: e.target.value })}
                    placeholder="ساعات العمل (عربي)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.hoursEn}
                    onChange={(e) => updateContactConfig({ hoursEn: e.target.value })}
                    placeholder="Working Hours (EN)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                </div>

                {/* Live AI Chat Settings */}
                <div className="space-y-2.5 border-t border-[#0B1F35]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#0B1F35]">
                      {isAr ? "إعدادات الدردشة الذكية (AI Chat)" : "Live AI Chat Widget"}
                    </span>
                    <input
                      type="checkbox"
                      checked={contact.chatEnabled}
                      onChange={(e) => updateContactConfig({ chatEnabled: e.target.checked })}
                      className="h-4 w-4 accent-[#0B1F35] cursor-pointer"
                    />
                  </div>
                  <input
                    value={contact.chatBotNameAr}
                    onChange={(e) => updateContactConfig({ chatBotNameAr: e.target.value })}
                    placeholder="اسم المساعد بالعربية"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <input
                    value={contact.chatBotNameEn}
                    onChange={(e) => updateContactConfig({ chatBotNameEn: e.target.value })}
                    placeholder="AI Assistant Name (EN)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <textarea
                    value={contact.chatWelcomeAr}
                    onChange={(e) => updateContactConfig({ chatWelcomeAr: e.target.value })}
                    rows={2}
                    placeholder="رسالة الترحيب (عربي)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                  <textarea
                    value={contact.chatWelcomeEn}
                    onChange={(e) => updateContactConfig({ chatWelcomeEn: e.target.value })}
                    rows={2}
                    placeholder="Welcome Message (EN)"
                    className="w-full rounded-xl border border-[#0B1F35]/15 bg-[#F8FAFC] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="p-4 border-t border-[#0B1F35]/10 flex items-center justify-between gap-2 bg-[#FAFCFE]">
                <button
                  type="button"
                  onClick={() => {
                    resetContactConfig();
                    notify(isAr ? "تمت استعادة الإعدادات الافتراضية" : "Contact defaults restored", "info");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B1F35]/15 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0B1F35] hover:bg-[#0B1F35]/5 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>{isAr ? "استعادة الافتراضي" : "Reset"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    notify(isAr ? "تم حفظ وتطبيق تعديلات التواصل مباشرة" : "Contact updates applied live", "success");
                  }}
                  className="rounded-xl bg-[#0B1F35] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#193d63] cursor-pointer"
                >
                  {isAr ? "تم الحفظ" : "Done"}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
