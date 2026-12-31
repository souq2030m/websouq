"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { useStoreCustomizer } from "@/lib/storeCustomizer";
import { SouqLogo } from "./SouqLogo";

type AuthApiResponse = {
  ok?: boolean;
  code?: string;
  error?: string;
  challenge?: string;
  delivery?: "email" | "sandbox";
  sandboxOtp?: string;
  message?: string;
  authenticated?: boolean;
  email?: string;
  retryAfterSec?: number;
};

type PopupVariant = "danger" | "warning" | "info" | "success";

type AuthPopupState = {
  variant: PopupVariant;
  badge: string;
  title: string;
  message: string;
  detailLabel?: string;
  detailValue?: string;
  previewOtp?: string;
  primaryLabel: string;
  primaryAction: "close" | "focus-email" | "focus-otp" | "autofill-otp" | "open-store";
  secondaryLabel?: string;
  secondaryAction?: "close" | "change-email";
  autoRedirect?: boolean;
};

async function parseJsonSafe(res: Response): Promise<AuthApiResponse> {
  try {
    const raw = await res.text();
    if (!raw.trim()) return {};
    return JSON.parse(raw) as AuthApiResponse;
  } catch {
    return {};
  }
}

export function SuperAdminGateClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const router = useRouter();
  const { setAdminMode, setDrawerOpen } = useStoreCustomizer();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const otpInputRef = useRef<HTMLInputElement | null>(null);
  const redirectTimerRef = useRef<number | null>(null);

  const [step, setStep] = useState<"email" | "otp" | "done">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [challenge, setChallenge] = useState("");
  const [sandboxOtp, setSandboxOtp] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [popup, setPopup] = useState<AuthPopupState | null>(null);

  const clearRedirectTimer = useCallback(() => {
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  }, []);

  const openStoreInstantly = useCallback(() => {
    clearRedirectTimer();
    setRedirecting(true);
    setDrawerOpen(true);
    setPopup(null);
    router.replace(`/${locale}`);
  }, [clearRedirectTimer, locale, router, setDrawerOpen]);

  // Eagerly prefetch the storefront route on mount so post-login navigation is instant
  useEffect(() => {
    router.prefetch(`/${locale}`);
    return () => {
      clearRedirectTimer();
    };
  }, [clearRedirectTimer, locale, router]);

  useEffect(() => {
    let active = true;
    fetch("/api/admin-auth", { credentials: "include", cache: "no-store" })
      .then((r) => parseJsonSafe(r))
      .then((data) => {
        if (!active) return;
        if (data.authenticated) {
          setEmail(data.email || "");
          setAdminMode(true);
          setStep("done");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [setAdminMode]);

  async function handleRequestOtp(e: FormEvent) {
    e.preventDefault();
    const cleanedEmail = email.trim().toLowerCase();
    setError("");
    setStatusMsg("");
    setSandboxOtp(null);

    if (!cleanedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      const msg = isAr
        ? "يرجى إدخال عنوان بريد إلكتروني صحيح."
        : "Please enter a valid email address format.";
      setError(msg);
      setPopup({
        variant: "warning",
        badge: isAr ? "تنبيه البريد" : "INVALID FORMAT",
        title: isAr ? "صيغة البريد الإلكتروني غير صحيحة" : "Invalid Email Format",
        message: msg,
        detailLabel: isAr ? "البريد المدخل" : "Submitted Input",
        detailValue: email || (isAr ? "(فارغ)" : "(empty)"),
        primaryLabel: isAr ? "تعديل البريد" : "Edit Email",
        primaryAction: "focus-email",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        credentials: "include",
        body: JSON.stringify({ action: "request-otp", email: cleanedEmail }),
      });
      const data = await parseJsonSafe(res);

      if (!res.ok || !data.ok) {
        const isUnauthorized =
          res.status === 403 && data.code !== "CROSS_ORIGIN";
        const isRateLimited = res.status === 429 || data.code === "RATE_LIMITED";

        if (isUnauthorized) {
          const msg = isAr
            ? "هذا البريد الإلكتروني غير مسجل كمدير عام (SuperAdmin). الدخول مقفل حصرياً على بريد المالك المعتمد."
            : "This email address is not registered as SuperAdmin. Access is strictly restricted to the authorized administrator email.";
          setError(msg);
          setPopup({
            variant: "danger",
            badge: isAr ? "وصول مرفوض" : "ACCESS DENIED",
            title: isAr ? "البريد الإلكتروني غير مصرح به" : "Unauthorized Email Address",
            message: msg,
            detailLabel: isAr ? "البريد الذي حاولت الدخول به" : "Attempted Email",
            detailValue: cleanedEmail,
            primaryLabel: isAr ? "جرّب بريداً آخر" : "Try Another Email",
            primaryAction: "focus-email",
          });
          return;
        }

        if (isRateLimited) {
          const waitSec = data.retryAfterSec ?? 60;
          const msg = isAr
            ? `تم تجاوز الحد المسموح من المحاولات. يرجى الانتظار ${waitSec} ثانية ثم المحاولة مجدداً.`
            : `Too many OTP attempts detected. Please wait ${waitSec} seconds before trying again.`;
          setError(msg);
          setPopup({
            variant: "warning",
            badge: isAr ? "حماية مؤقتة" : "RATE LIMITED",
            title: isAr ? "محاولات كثيرة جداً" : "Too Many Requests",
            message: msg,
            primaryLabel: isAr ? "حسناً" : "Got It",
            primaryAction: "close",
          });
          return;
        }

        const fallbackErr =
          (data.code !== "EMAIL_DELIVERY_FAILED" && data.error) ||
          (isAr
            ? "تعذر إرسال رمز التحقق حالياً. يرجى المحاولة مرة أخرى."
            : "Unable to process OTP request right now. Please try again.");
        setError(fallbackErr);
        setPopup({
          variant: "danger",
          badge: isAr ? "تنبيه أمني" : "REQUEST BLOCKED",
          title: isAr ? "لم يتم إرسال رمز التحقق" : "OTP Request Failed",
          message: fallbackErr,
          detailLabel: isAr ? "البريد المدخل" : "Email",
          detailValue: cleanedEmail,
          primaryLabel: isAr ? "المحاولة مرة أخرى" : "Try Again",
          primaryAction: "focus-email",
        });
        return;
      }

      setChallenge(data.challenge || "");
      setStatusMsg(
        data.delivery === "email"
          ? isAr
            ? "تم إرسال رمز OTP المكوّن من 6 أرقام إلى بريدك الإلكتروني."
            : "A 6-digit OTP code has been sent to your SuperAdmin inbox."
          : isAr
            ? "تم التحقق من بريد المدير العام وإصدار رمز التحقق الفوري."
            : "SuperAdmin email verified. Your instant 6-digit verification OTP is ready.",
      );
      if (data.delivery === "sandbox" && data.sandboxOtp) {
        setSandboxOtp(data.sandboxOtp);
      }
      setStep("otp");

      setPopup({
        variant: "info",
        badge: isAr ? "تم إرسال الرمز" : "OTP ISSUED",
        title: isAr ? "تم التحقق من البريد بنجاح" : "Verification OTP Ready",
        message:
          data.delivery === "email"
            ? isAr
              ? "تحقق من بريدك الإلكتروني وأدخل رمز التحقق المكوّن من 6 أرقام لتفعيل أداة التخصيص."
              : "Check your SuperAdmin email inbox and enter the 6-digit OTP code to unlock the Store Customizer."
            : isAr
              ? "تم التحقق من بريد SuperAdmin بنجاح. يمكنك نسخ الرمز أدناه أو الضغط على التعبئة التلقائية للدخول فوراً."
              : "SuperAdmin email verified! Tap below to auto-fill your 6-digit preview OTP and sign in instantly.",
        detailLabel: isAr ? "البريد المعتمد" : "Verified SuperAdmin",
        detailValue: cleanedEmail,
        previewOtp: data.delivery === "sandbox" ? data.sandboxOtp : undefined,
        primaryLabel:
          data.delivery === "sandbox" && data.sandboxOtp
            ? isAr
              ? "تعبئة الرمز تلقائياً والمتابعة"
              : "Auto-Fill OTP & Continue"
            : isAr
              ? "إدخال رمز التحقق"
              : "Enter 6-Digit OTP",
        primaryAction:
          data.delivery === "sandbox" && data.sandboxOtp ? "autofill-otp" : "focus-otp",
        secondaryLabel: isAr ? "إغلاق" : "Dismiss",
        secondaryAction: "close",
      });
    } catch {
      const msg = isAr
        ? "تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت وحاول مرة أخرى."
        : "Could not reach the server. Please check your connection and try again.";
      setError(msg);
      setPopup({
        variant: "danger",
        badge: isAr ? "خطأ اتصال" : "CONNECTION ERROR",
        title: isAr ? "تعذر الاتصال بالخادم" : "Connection Interrupted",
        message: msg,
        primaryLabel: isAr ? "إعادة المحاولة" : "Try Again",
        primaryAction: "close",
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: FormEvent) {
    e.preventDefault();
    const cleanedOtp = otp.trim();
    const cleanedEmail = email.trim().toLowerCase();
    setError("");

    if (!/^\d{6}$/.test(cleanedOtp)) {
      const msg = isAr
        ? "يجب أن يتكون رمز التحقق OTP من 6 أرقام بالضبط."
        : "Please enter a complete 6-digit numeric OTP code.";
      setError(msg);
      setPopup({
        variant: "warning",
        badge: isAr ? "رمز غير مكتمل" : "INCOMPLETE CODE",
        title: isAr ? "رمز OTP غير مكتمل" : "Enter All 6 Digits",
        message: msg,
        primaryLabel: isAr ? "إكمال الرمز" : "Complete OTP",
        primaryAction: "focus-otp",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        credentials: "include",
        body: JSON.stringify({
          action: "verify-otp",
          email: cleanedEmail,
          otp: cleanedOtp,
          challenge,
        }),
      });
      const data = await parseJsonSafe(res);

      if (!res.ok || !data.ok) {
        const isRateLimited = res.status === 429 || data.code === "RATE_LIMITED";
        const msg = isRateLimited
          ? isAr
            ? "محاولات تحقق كثيرة جداً. يرجى الانتظار قليلاً قبل المحاولة مجدداً."
            : "Too many failed OTP attempts. Please wait a moment and try again."
          : isAr
            ? "رمز التحقق المكوّن من 6 أرقام غير صحيح أو منتهي الصلاحية أو تم استخدامه مسبقاً."
            : "The 6-digit OTP code is invalid, expired, or has already been used.";
        setError(msg);
        setPopup({
          variant: "danger",
          badge: isAr ? "رمز خاطئ" : "INVALID OTP",
          title: isAr ? "فشل التحقق من الرمز" : "Verification Failed",
          message: msg,
          detailLabel: isAr ? "الرمز المدخل" : "Entered Code",
          detailValue: cleanedOtp,
          primaryLabel: isAr ? "إعادة إدخال الرمز" : "Re-enter OTP",
          primaryAction: "focus-otp",
          secondaryLabel: isAr ? "طلب رمز جديد" : "Request New OTP",
          secondaryAction: "change-email",
        });
        return;
      }

      setAdminMode(true);
      setStep("done");
      setDrawerOpen(true);

      setPopup({
        variant: "success",
        badge: isAr ? "تم الدخول بنجاح" : "LOGIN SUCCESSFUL",
        title: isAr ? "مرحباً بك في وضع المدير العام!" : "SuperAdmin Unlocked!",
        message: isAr
          ? "تم التحقق بنجاح وتفعيل أداة تخصيص المتجر. جاري فتح الصفحة الرئيسية فوراً..."
          : "Authentication verified and Store Customizer is unlocked. Opening your storefront now...",
        detailLabel: isAr ? "الحساب النشط" : "Active SuperAdmin",
        detailValue: cleanedEmail,
        primaryLabel: isAr ? "فتح المتجر الآن" : "Open Storefront Now",
        primaryAction: "open-store",
        autoRedirect: true,
      });

      clearRedirectTimer();
      redirectTimerRef.current = window.setTimeout(() => {
        openStoreInstantly();
      }, 650);
    } catch {
      const msg = isAr
        ? "تعذر الاتصال بالخادم للتحقق من الرمز."
        : "Could not verify OTP due to a connection error.";
      setError(msg);
      setPopup({
        variant: "danger",
        badge: isAr ? "خطأ اتصال" : "CONNECTION ERROR",
        title: isAr ? "فشل التحقق" : "Verification Error",
        message: msg,
        primaryLabel: isAr ? "المحاولة مرة أخرى" : "Try Again",
        primaryAction: "focus-otp",
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    clearRedirectTimer();
    await fetch("/api/admin-auth", {
      method: "DELETE",
      headers: { "X-Requested-With": "XMLHttpRequest" },
      credentials: "include",
    });
    setAdminMode(false);
    setDrawerOpen(false);
    setStep("email");
    setOtp("");
    setChallenge("");
    setSandboxOtp(null);
    setError("");
    setStatusMsg("");
    setPopup({
      variant: "info",
      badge: isAr ? "تم الخروج" : "SIGNED OUT",
      title: isAr ? "تم تسجيل الخروج بنجاح" : "SuperAdmin Session Closed",
      message: isAr
        ? "تم إخفاء زر التخصيص عن الواجهة العامة بنجاح."
        : "The Store Customizer button is now hidden from the public storefront.",
      primaryLabel: isAr ? "حسناً" : "OK",
      primaryAction: "close",
    });
  }

  function handlePopupPrimary() {
    if (!popup) return;
    const action = popup.primaryAction;
    const codeToFill = popup.previewOtp;
    setPopup(null);

    if (action === "open-store") {
      openStoreInstantly();
      return;
    }
    if (action === "autofill-otp" && codeToFill) {
      setOtp(codeToFill);
      window.setTimeout(() => otpInputRef.current?.focus(), 60);
      return;
    }
    if (action === "focus-email") {
      window.setTimeout(() => {
        emailInputRef.current?.focus();
        emailInputRef.current?.select();
      }, 60);
      return;
    }
    if (action === "focus-otp") {
      window.setTimeout(() => {
        otpInputRef.current?.focus();
        otpInputRef.current?.select();
      }, 60);
    }
  }

  function handlePopupSecondary() {
    if (!popup) return;
    const action = popup.secondaryAction;
    setPopup(null);
    if (action === "change-email") {
      setStep("email");
      setOtp("");
      setSandboxOtp(null);
      setError("");
      window.setTimeout(() => emailInputRef.current?.focus(), 60);
    }
  }

  return (
    <section
      className="relative flex min-h-[82vh] items-center justify-center px-4 py-16"
      style={{
        background:
          "radial-gradient(60% 60% at 80% 10%, rgba(124,200,206,0.18), transparent 65%), linear-gradient(155deg, #081526 0%, #112E4D 100%)",
      }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-7 text-[color:var(--souq-primary)] shadow-[0_36px_100px_-24px_rgba(0,0,0,0.65)] sm:p-9">
        <div className="mb-6 flex items-center justify-between">
          <SouqLogo size={38} withWordmark locale={locale} />
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--souq-mist)] px-3 py-1.5 text-[11px] font-extrabold text-[color:var(--souq-primary)]">
            <Lock size={12} style={{ color: "var(--souq-gold)" }} />
            <span>{isAr ? "بوابة سرية" : "PRIVATE GATE"}</span>
          </span>
        </div>

        <h1 className="font-display text-2xl font-black text-[color:var(--souq-primary)]">
          {isAr ? "تسجيل دخول المدير العام" : "SuperAdmin Secure Login"}
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[color:var(--souq-text-muted)]">
          {isAr
            ? "هذه الصفحة مخفية تماماً عن العملاء. بعد التحقق بالبريد الإلكتروني ورمز OTP يظهر زر تخصيص المتجر."
            : "Hidden from public visitors. Verify your registered SuperAdmin email and 6-digit OTP to unlock the Store Customizer."}
        </p>

        {error ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
            <ShieldAlert size={16} className="mt-0.5 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        ) : null}

        {step === "email" ? (
          <form onSubmit={handleRequestOtp} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold">
                {isAr ? "البريد الإلكتروني للمدير العام" : "SuperAdmin Email Address"}
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  ref={emailInputRef}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="superadmin@email.com"
                  className="w-full rounded-xl border border-slate-200 bg-[var(--souq-mist)] py-3 pe-4 ps-10 text-sm font-bold text-[color:var(--souq-primary)] outline-none transition focus:border-[#0B1F35] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-dark btn-shine w-full justify-center"
            >
              <ShieldCheck size={16} />
              <span>
                {loading
                  ? isAr
                    ? "جاري التحقق وإرسال الرمز..."
                    : "Verifying & Sending OTP..."
                  : isAr
                    ? "إرسال رمز التحقق OTP للبريد"
                    : "Send Email Verification OTP"}
              </span>
            </button>
          </form>
        ) : null}

        {step === "otp" ? (
          <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
            {statusMsg ? (
              <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-bold text-emerald-900">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                <span>{statusMsg}</span>
              </div>
            ) : null}

            {sandboxOtp ? (
              <div className="rounded-2xl bg-[#112E4D] p-4 text-center text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                  {isAr ? "رمز OTP للتحقق الفوري (وضع المعاينة)" : "INSTANT VERIFICATION OTP (PREVIEW)"}
                </p>
                <p className="mt-1 font-mono text-2xl font-black tracking-[0.35em] text-[color:var(--souq-accent-soft)]">
                  {sandboxOtp}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOtp(sandboxOtp);
                    otpInputRef.current?.focus();
                  }}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-[11px] font-extrabold text-white transition hover:bg-white/25"
                >
                  <Sparkles size={12} />
                  <span>{isAr ? "تعبئة الرمز تلقائياً" : "Auto-Fill Code"}</span>
                </button>
              </div>
            ) : null}

            <div>
              <label className="mb-1.5 block text-xs font-extrabold">
                {isAr ? "أدخل رمز التحقق المكوّن من 6 أرقام" : "Enter 6-Digit Email OTP"}
              </label>
              <div className="relative">
                <KeyRound
                  size={15}
                  className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  ref={otpInputRef}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, ""));
                    if (error) setError("");
                  }}
                  placeholder="123456"
                  className="w-full rounded-xl border border-slate-200 bg-[var(--souq-mist)] py-3 pe-4 ps-10 font-mono text-lg font-black tracking-[0.35em] text-[color:var(--souq-primary)] outline-none transition focus:border-[#0B1F35] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className="btn btn-gold btn-shine w-full justify-center"
            >
              <CheckCircle2 size={16} />
              <span>
                {loading
                  ? isAr
                    ? "جاري التحقق..."
                    : "Verifying..."
                  : isAr
                    ? "تأكيد الدخول وفتح التخصيص"
                    : "Verify & Unlock Customizer"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("email");
                setOtp("");
                setSandboxOtp(null);
                setError("");
              }}
              className="w-full text-center text-xs font-bold text-[color:var(--souq-text-muted)] hover:underline"
            >
              {isAr ? "تغيير البريد الإلكتروني" : "Change Email"}
            </button>
          </form>
        ) : null}

        {step === "done" ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <CheckCircle2 size={18} className="text-emerald-600" />
                <span>{isAr ? "تم تسجيل دخول المدير العام بنجاح" : "SuperAdmin Authenticated"}</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-emerald-800">{email}</p>
            </div>

            <button
              type="button"
              disabled={redirecting}
              onClick={openStoreInstantly}
              className="btn btn-gold btn-shine w-full justify-center"
            >
              <SlidersHorizontal size={15} />
              <span>
                {redirecting
                  ? isAr
                    ? "جاري فتح المتجر..."
                    : "Opening Storefront..."
                  : isAr
                    ? "فتح المتجر مع أداة التخصيص"
                    : "Open Store & Customizer"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-rose-50 py-2.5 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100"
            >
              <LogOut size={14} />
              <span>{isAr ? "تسجيل الخروج (إخفاء زر التخصيص)" : "Sign Out (Hide Customizer)"}</span>
            </button>
          </div>
        ) : null}

        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <Link
            href={`/${locale}`}
            prefetch
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--souq-text-muted)] hover:text-[color:var(--souq-primary)]"
          >
            <BackArrow size={13} />
            <span>{isAr ? "العودة إلى المتجر" : "Return to Storefront"}</span>
          </Link>
        </div>
      </div>

      {/* Modern Alert & Success Popup Modal */}
      <AnimatePresence>
        {popup ? (
          <motion.div
            key="auth-popup-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => {
              if (!popup.autoRedirect) setPopup(null);
            }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#061120]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              key="auth-popup-card"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white p-6 text-[color:var(--souq-primary)] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.6)]"
            >
              {/* Accent Top Bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1.5 ${
                  popup.variant === "danger"
                    ? "bg-gradient-to-r from-rose-500 via-red-600 to-rose-500"
                    : popup.variant === "warning"
                      ? "bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500"
                      : popup.variant === "success"
                        ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600"
                        : "bg-gradient-to-r from-[#0B1F35] via-[#2A7B82] to-[#C5A86E]"
                }`}
              />

              {!popup.autoRedirect ? (
                <button
                  type="button"
                  onClick={() => setPopup(null)}
                  aria-label={isAr ? "إغلاق" : "Close"}
                  className="absolute end-4 top-4 flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
                >
                  <X size={15} />
                </button>
              ) : null}

              <div className="flex flex-col items-center text-center">
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${
                    popup.variant === "danger"
                      ? "bg-rose-50 text-rose-600 ring-1 ring-rose-200"
                      : popup.variant === "warning"
                        ? "bg-amber-50 text-amber-600 ring-1 ring-amber-200"
                        : popup.variant === "success"
                          ? "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200"
                          : "bg-teal-50 text-[#112E4D] ring-1 ring-teal-200"
                  }`}
                >
                  {popup.variant === "danger" ? (
                    <ShieldAlert size={28} />
                  ) : popup.variant === "warning" ? (
                    <AlertTriangle size={28} />
                  ) : popup.variant === "success" ? (
                    <CheckCircle2 size={28} />
                  ) : (
                    <ShieldCheck size={28} />
                  )}
                </div>

                <span
                  className={`rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-widest ${
                    popup.variant === "danger"
                      ? "bg-rose-100 text-rose-700"
                      : popup.variant === "warning"
                        ? "bg-amber-100 text-amber-800"
                        : popup.variant === "success"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-[#0B1F35]"
                  }`}
                >
                  {popup.badge}
                </span>

                <h2 className="mt-3 font-display text-lg font-black text-[#0B1F35]">
                  {popup.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {popup.message}
                </p>

                {popup.detailValue ? (
                  <div className="mt-4 w-full rounded-2xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-center">
                    {popup.detailLabel ? (
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {popup.detailLabel}
                      </p>
                    ) : null}
                    <p className="mt-0.5 break-all font-mono text-xs font-extrabold text-[#0B1F35]">
                      {popup.detailValue}
                    </p>
                  </div>
                ) : null}

                {popup.previewOtp ? (
                  <div className="mt-3 w-full rounded-2xl bg-[#0B1F35] px-4 py-3 text-center text-white">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#E5C98E]">
                      {isAr ? "رمز التحقق المؤقت" : "6-DIGIT PREVIEW OTP"}
                    </p>
                    <p className="mt-1 font-mono text-2xl font-black tracking-[0.35em] text-[#7CC8CE]">
                      {popup.previewOtp}
                    </p>
                  </div>
                ) : null}

                {popup.autoRedirect ? (
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-emerald-100">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.65, ease: "linear" }}
                      className="h-full rounded-full bg-emerald-500"
                    />
                  </div>
                ) : null}

                <div className="mt-5 flex w-full flex-col gap-2">
                  <button
                    type="button"
                    onClick={handlePopupPrimary}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-black text-white shadow-sm transition active:scale-[0.98] ${
                      popup.variant === "danger"
                        ? "bg-rose-600 hover:bg-rose-700"
                        : popup.variant === "warning"
                          ? "bg-amber-600 hover:bg-amber-700"
                          : popup.variant === "success"
                            ? "bg-emerald-600 hover:bg-emerald-700"
                            : "bg-[#0B1F35] hover:bg-[#14375C]"
                    }`}
                  >
                    <span>{popup.primaryLabel}</span>
                  </button>

                  {popup.secondaryLabel ? (
                    <button
                      type="button"
                      onClick={handlePopupSecondary}
                      className="w-full rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200"
                    >
                      {popup.secondaryLabel}
                    </button>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
