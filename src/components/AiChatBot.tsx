"use client";

import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

type Msg = { role: "bot" | "user"; text: string };

function replyFor(input: string, locale: Locale): string {
  const q = input.toLowerCase();
  const isAr = locale === "ar";

  if (/ai|ذكاء|استوديو|design studio|media/.test(q)) {
    return isAr
      ? "استوديو التصميم بالذكاء الاصطناعي داخل لوحة المتجر — صور وفيديو للمنتجات والحملات دون أدوات خارجية."
      : "AI Design Studio lives inside Store Admin — product images and campaign video without leaving Souq.";
  }
  if (/whatsapp|واتساب|social|اجتماع|تيك|انستغرام|instagram|tiktok/.test(q)) {
    return isAr
      ? "التجارة الاجتماعية جاهزة: طلب واتساب، روابط منتجات قابلة للمشاركة، وهوية متجر ثابتة لكل قناة."
      : "Social commerce is ready: WhatsApp ordering, shareable product links, and branded storefront URLs.";
  }
  if (/offer|عرض|رمضان|عيد|ramadan|eid|coupon|قسيم/.test(q)) {
    return isAr
      ? "العروض الموسمية من أدوات التسويق: قسائم رمضان والعيد، سلات متروكة، وولاء — كل ذلك من لوحة واحدة."
      : "Seasonal offers from Marketing Tools: Ramadan/Eid coupons, abandoned carts, and loyalty in one place.";
  }
  if (/price|سعر|باق|pricing|plan|مجاني|free|pro|premium/.test(q)) {
    return isAr
      ? "الباقات: أساسي ١٠٠، احترافي ٣٠٠، مميز ٥٠٠ ر.س شهرياً. خصم ٦ أشهر ١٥٪ و١٢ شهراً ٢٥٪. إضافات الذكاء مقفلة حتى الدفع وموافقة الماستر. المميز: هوستنجر والنطاق مجاناً لأول ٢٠ متجراً."
      : "Plans: Starter 100, Pro 300, Premium 500 SAR/mo. 6mo −15%, 12mo −25%. AI add-ons locked until pay + Master unlock. Premium: free Hostinger+domain for first 20 stores.";
  }
  if (/login|دخول|invite|دعو|سجل|register|onboard/.test(q)) {
    return isAr
      ? "التسجيل عبر دعوة فقط. اطلب دعوة من صفحة التواصل؛ الماستر يرسل رابط التسجيل الآمن."
      : "Invite-only onboarding. Request an invite on Contact; Master sends the secure register link.";
  }
  if (/pay|دفع|مدى|tabby|tamara|شحن|smsa|shipping|امكان|إمكان|aramex|dhl/.test(q)) {
    return isAr
      ? "المدفوعات: مدى، فيزا، آبل باي، جوجل باي، سامسونج باي، إس تي سي باي، تابي، تمارا، إمكان، باي بال، مدفوعاتكم، ميس باي، التحويل البنكي، ومحفظة العميل. الشحن: سمسا، أرامكس، رد بوكس، أي مكان، دي إتش إل، وجيه آند تي."
      : "Payments: Mada, Visa, Apple Pay, Google Pay, Samsung Pay, STC Pay, Tabby, Tamara, Emkan, PayPal, MadfoatCom, MIS Pay, bank transfer, and customer wallet. Shipping: SMSA, Aramex, RedBox, AyMakan, DHL Express, and J&T Express.";
  }

  return isAr
    ? "أنا مساعد سوق. اسأل عن الذكاء الاصطناعي، واتساب، العروض، الأسعار، أو التسجيل بالدعوة — أو افتح طلب دعوة من زر التواصل."
    : "I'm the Souq assistant. Ask about AI, WhatsApp, offers, pricing, or invite onboarding — or open Request invite from Contact.";
}

export function AiChatBot({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const starter = useMemo<Msg>(
    () => ({
      role: "bot",
      text: isAr
        ? "مرحباً — أنا مساعد سوق. كيف أساعدك؟ (ذكاء اصطناعي، عروض، أسعار، دعوة…)"
        : "Hi — I'm the Souq assistant. How can I help? (AI, offers, pricing, invite…)",
    }),
    [isAr],
  );

  const [messages, setMessages] = useState<Msg[]>([starter]);

  useEffect(() => {
    setMessages([starter]);
  }, [starter]);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    const onScroll = () => {
      const remaining =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setNearFooter(remaining < 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const quick = isAr
    ? [
        { label: "الذكاء الاصطناعي", q: "استوديو الذكاء الاصطناعي" },
        { label: "العروض", q: "عروض رمضان والعيد" },
        { label: "الأسعار", q: "الأسعار والباقات" },
      ]
    : [
        { label: "AI Studio", q: "AI Design Studio" },
        { label: "Offers", q: "Ramadan and Eid offers" },
        { label: "Pricing", q: "pricing plans" },
      ];

  function pushUser(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: replyFor(trimmed, locale) }]);
      setBusy(false);
    }, 420);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    pushUser(input);
  }

  return (
    <div className={`ai-chat ${open ? "is-open" : ""} ${nearFooter ? "is-lifted" : ""}`}>
      {open ? (
        <div className="ai-chat-panel" role="dialog" aria-label={isAr ? "محادثة سوق" : "Souq chat"}>
          <div className="ai-chat-head">
            <span className="ai-chat-avatar">
              <Bot size={18} />
            </span>
            <div>
              <p className="ai-chat-title">{isAr ? "مساعد سوق" : "Souq Assistant"}</p>
              <p className="ai-chat-sub">{isAr ? "ردود فورية عن المنصة" : "Instant answers about the platform"}</p>
            </div>
            <button type="button" className="ai-chat-close" onClick={() => setOpen(false)} aria-label={isAr ? "إغلاق" : "Close"}>
              <X size={16} />
            </button>
          </div>

          <div className="ai-chat-quick">
            {quick.map((item) => (
              <button key={item.label} type="button" className="ai-chip" onClick={() => pushUser(item.q)}>
                {item.label}
              </button>
            ))}
          </div>

          <div className="ai-chat-messages" ref={listRef}>
            {messages.map((msg, i) => (
              <div key={`${msg.role}-${i}`} className={`ai-bubble ai-bubble-${msg.role}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <form className="ai-chat-form" onSubmit={onSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isAr ? "اكتب سؤالك…" : "Ask about Souq…"}
              aria-label={isAr ? "رسالة" : "Message"}
            />
            <button type="submit" className="ai-send" disabled={busy || !input.trim()} aria-label={isAr ? "إرسال" : "Send"}>
              <Send size={16} />
            </button>
          </form>

          <a href={`/${locale}/contact`} className="ai-chat-cta">
            {t.ctaRequestInvite}
          </a>
        </div>
      ) : null}

      <button
        type="button"
        className={`float-btn float-btn-chat ${nearFooter ? "is-lifted" : ""}`}
        aria-label={isAr ? "فتح المساعد" : "Open assistant"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
    </div>
  );
}
