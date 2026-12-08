"use client";

import { Monitor, Smartphone, Tablet, X } from "lucide-react";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { useStoreCustomizer, type PreviewDevice } from "@/lib/storeCustomizer";

const DEVICE_WIDTHS: Record<PreviewDevice, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

export function ViewportStage({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const { device, setDevice } = useStoreCustomizer();
  const isAr = locale === "ar";
  const isFramed = device !== "desktop";

  return (
    <div
      className={
        isFramed
          ? "min-h-screen bg-[#0c1828] px-3 pb-16 pt-16 transition-colors duration-200"
          : "min-h-screen transition-colors duration-200"
      }
    >
      {isFramed ? (
        <div className="fixed inset-x-0 top-0 z-[70] flex items-center justify-center gap-2 border-b border-white/10 bg-[#0b1726]/95 px-4 py-2 text-white backdrop-blur-md">
          <span className="hidden text-xs font-semibold text-white/70 sm:inline">
            {isAr ? "معاينة الجهاز:" : "Device preview:"}
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-white/10 p-1">
            {(
              [
                { id: "desktop", icon: Monitor, label: isAr ? "سطح المكتب" : "Desktop" },
                { id: "tablet", icon: Tablet, label: isAr ? "تابلت 768px" : "Tablet 768px" },
                { id: "mobile", icon: Smartphone, label: isAr ? "جوال 390px" : "Mobile 390px" },
              ] as const
            ).map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  device === id
                    ? "bg-[#7CC8CE] text-[#0B1F35]"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setDevice("desktop")}
            className="ms-2 inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X size={13} />
            <span>{isAr ? "إنهاء" : "Exit"}</span>
          </button>
        </div>
      ) : null}

      <div
        data-preview-device={device}
        style={{
          width: DEVICE_WIDTHS[device],
          maxWidth: "100%",
        }}
        className={
          isFramed
            ? "preview-device-frame mx-auto overflow-x-clip rounded-[28px] bg-[var(--bg-page)] shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-4 ring-white/15 transition-[width] duration-300 ease-out"
            : "w-full"
        }
      >
        {children}
      </div>
    </div>
  );
}
