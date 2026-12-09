"use client";

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  PencilLine,
  RotateCcw,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { useStoreCustomizer } from "@/lib/storeCustomizer";

const EDITABLE_TAGS = new Set([
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "P",
  "SPAN",
  "A",
  "BUTTON",
  "LI",
  "DT",
  "DD",
  "TD",
  "TH",
  "LABEL",
  "BLOCKQUOTE",
  "FIGCAPTION",
  "SMALL",
  "STRONG",
  "EM",
  "DIV",
]);

const SKIP_SELECTORS = [
  "[data-customizer-ui]",
  "[data-inline-editor-ui]",
  ".customizer-fab-dock",
  ".section-quick-edit-btn",
  "[role='dialog']",
  "input",
  "textarea",
  "select",
  "script",
  "style",
  "noscript",
].join(",");

function getDirectTextNodes(el: HTMLElement): Text[] {
  const nodes: Text[] = [];
  for (let i = 0; i < el.childNodes.length; i++) {
    const n = el.childNodes[i];
    if (n.nodeType === Node.TEXT_NODE && (n.nodeValue ?? "").trim().length > 0) {
      nodes.push(n as Text);
    }
  }
  return nodes;
}

function readElementText(el: HTMLElement): string {
  if (el.children.length === 0) {
    return (el.textContent ?? "").trim();
  }
  const direct = getDirectTextNodes(el);
  if (direct.length > 0) {
    return direct.map((n) => n.nodeValue ?? "").join("").trim();
  }
  return (el.textContent ?? "").trim();
}

function writeElementText(el: HTMLElement, nextText: string) {
  if (el.children.length === 0) {
    if (el.textContent !== nextText) {
      el.textContent = nextText;
    }
    return;
  }
  const direct = getDirectTextNodes(el);
  if (direct.length > 0) {
    if (direct[0].nodeValue !== nextText) {
      direct[0].nodeValue = nextText;
    }
    for (let i = 1; i < direct.length; i++) {
      direct[i].nodeValue = "";
    }
    return;
  }
  if (el.textContent !== nextText) {
    el.textContent = nextText;
  }
}

function isSimpleEditableTarget(el: HTMLElement): boolean {
  if (!EDITABLE_TAGS.has(el.tagName)) return false;
  if (el.closest(SKIP_SELECTORS)) return false;

  // Must have visible text
  const text = readElementText(el);
  if (!text) return false;

  // Pure leaf text element
  if (el.children.length === 0) return true;

  // Allow elements with direct text + inline icons (e.g., button/link with <svg>)
  const directTexts = getDirectTextNodes(el);
  if (directTexts.length > 0) {
    const hasBlockChild = Array.from(el.children).some((ch) => {
      const tag = ch.tagName;
      return tag !== "SVG" && tag !== "BR" && tag !== "IMG";
    });
    if (!hasBlockChild) return true;
  }

  return false;
}

function findEditableTarget(rawTarget: EventTarget | null): HTMLElement | null {
  if (!(rawTarget instanceof Node)) return null;
  let el: HTMLElement | null =
    rawTarget instanceof HTMLElement ? rawTarget : rawTarget.parentElement;

  let hops = 0;
  while (el && hops < 6) {
    if (el.closest(SKIP_SELECTORS)) return null;
    if (isSimpleEditableTarget(el)) return el;
    // If user clicked inside an SVG inside a button/link, walk up
    el = el.parentElement;
    hops++;
  }
  return null;
}

function computeDomKey(el: HTMLElement, locale: Locale, pathname: string): string | null {
  const header = el.closest("header");
  const footer = el.closest("footer");
  const sectionWrap = el.closest<HTMLElement>("[data-section-id]");
  const mainEl = el.closest("main");

  let scope = pathname || `/${locale}`;
  let anchor: HTMLElement | null = null;
  let anchorLabel = "root";

  if (header) {
    scope = `${locale}:shared`;
    anchor = header;
    anchorLabel = "header";
  } else if (footer) {
    scope = `${locale}:shared`;
    anchor = footer;
    anchorLabel = "footer";
  } else if (sectionWrap) {
    scope = `${locale}:${pathname}`;
    anchor = sectionWrap;
    anchorLabel = `sec:${sectionWrap.dataset.sectionId || "unknown"}`;
  } else if (mainEl) {
    scope = `${locale}:${pathname}`;
    anchor = mainEl;
    anchorLabel = "main";
  } else {
    // TopBar or other shared chrome outside main
    scope = `${locale}:shared`;
    anchor = document.body;
    anchorLabel = "body";
  }

  if (!anchor) return null;

  const segments: string[] = [];
  let cur: HTMLElement | null = el;
  while (cur && cur !== anchor && cur !== document.body) {
    const parent: HTMLElement | null = cur.parentElement;
    if (!parent) break;
    const tag = cur.tagName.toLowerCase();
    let idx = 0;
    for (let i = 0; i < parent.children.length; i++) {
      const sibling = parent.children[i];
      if (sibling === cur) break;
      if (sibling.tagName === cur.tagName) idx++;
    }
    segments.push(`${tag}:${idx}`);
    cur = parent;
  }

  segments.reverse();
  return `${scope}::${anchorLabel}>${segments.join(">")}`;
}

function resolveElementByKey(
  key: string,
  locale: Locale,
  pathname: string,
): HTMLElement | null {
  const sep = key.indexOf("::");
  if (sep === -1) return null;
  const scope = key.slice(0, sep);
  const pathPart = key.slice(sep + 2);

  const validShared = `${locale}:shared`;
  const validPage = `${locale}:${pathname}`;
  if (scope !== validShared && scope !== validPage) return null;

  const gt = pathPart.indexOf(">");
  const anchorLabel = gt === -1 ? pathPart : pathPart.slice(0, gt);
  const rest = gt === -1 ? "" : pathPart.slice(gt + 1);

  let anchor: HTMLElement | null = null;
  if (anchorLabel === "header") {
    anchor = document.querySelector("header");
  } else if (anchorLabel === "footer") {
    anchor = document.querySelector("footer");
  } else if (anchorLabel === "main") {
    anchor = document.querySelector("main");
  } else if (anchorLabel === "body") {
    anchor = document.body;
  } else if (anchorLabel.startsWith("sec:")) {
    const secId = anchorLabel.slice(4);
    anchor = document.querySelector<HTMLElement>(`[data-section-id="${CSS.escape(secId)}"]`);
  }

  if (!anchor) return null;
  if (!rest) return anchor;

  const parts = rest.split(">").filter(Boolean);
  let cur: HTMLElement | null = anchor;

  for (const part of parts) {
    const [tag, idxStr] = part.split(":");
    const targetIdx = Number(idxStr);
    if (!cur || !tag || Number.isNaN(targetIdx)) return null;

    let count = 0;
    let found: HTMLElement | null = null;
    for (let i = 0; i < cur.children.length; i++) {
      const child = cur.children[i] as HTMLElement;
      if (child.tagName.toLowerCase() === tag) {
        if (count === targetIdx) {
          found = child;
          break;
        }
        count++;
      }
    }
    if (!found) return null;
    cur = found;
  }

  return cur;
}

type ActiveEditState = {
  el: HTMLElement;
  key: string;
  previousText: string;
  fontSizePx: number;
  hadFontOverride: boolean;
  previousFontOverride?: number;
  offsetYPx: number;
  hadOffsetYOverride: boolean;
  previousOffsetYOverride?: number;
  textAlign?: "left" | "center" | "right";
  hadTextAlignOverride: boolean;
  previousTextAlignOverride?: "left" | "center" | "right";
  rect: { top: number; left: number };
};

export function LiveInlineTextEditor({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const pathname = usePathname() || `/${locale}`;
  const {
    config,
    adminMode,
    inlineEditEnabled,
    setInlineTextOverride,
    removeInlineTextOverride,
    setInlineFontSizeOverride,
    removeInlineFontSizeOverride,
    setInlineOffsetYOverride,
    removeInlineOffsetYOverride,
    setInlineTextAlignOverride,
    removeInlineTextAlignOverride,
    notify,
  } = useStoreCustomizer();

  const [activeEdit, setActiveEdit] = useState<ActiveEditState | null>(null);
  const activeEditRef = useRef<ActiveEditState | null>(null);
  const applyingRef = useRef(false);

  const overrides = config.inlineTextOverrides ?? {};
  const fontOverrides = config.inlineFontSizeOverrides ?? {};
  const offsetYOverrides = config.inlineOffsetYOverrides ?? {};
  const textAlignOverrides = config.inlineTextAlignOverrides ?? {};
  const overridesRef = useRef(overrides);
  const fontOverridesRef = useRef(fontOverrides);
  const offsetYOverridesRef = useRef(offsetYOverrides);
  const textAlignOverridesRef = useRef(textAlignOverrides);
  useEffect(() => {
    overridesRef.current = overrides;
  }, [overrides]);
  useEffect(() => {
    fontOverridesRef.current = fontOverrides;
  }, [fontOverrides]);
  useEffect(() => {
    offsetYOverridesRef.current = offsetYOverrides;
  }, [offsetYOverrides]);
  useEffect(() => {
    textAlignOverridesRef.current = textAlignOverrides;
  }, [textAlignOverrides]);

  useEffect(() => {
    activeEditRef.current = activeEdit;
  }, [activeEdit]);

  // Apply all saved text, font-size, alignment & vertical-offset overrides for the current locale & route (runs for ALL visitors)
  const applyOverridesToDom = useCallback(() => {
    if (applyingRef.current) return;
    const currentOverrides = overridesRef.current;
    const currentFontOverrides = fontOverridesRef.current;
    const currentOffsetYOverrides = offsetYOverridesRef.current;
    const currentAlignOverrides = textAlignOverridesRef.current;
    const textEntries = Object.entries(currentOverrides);
    const fontEntries = Object.entries(currentFontOverrides);
    const offsetYEntries = Object.entries(currentOffsetYOverrides);
    const alignEntries = Object.entries(currentAlignOverrides);
    if (
      textEntries.length === 0 &&
      fontEntries.length === 0 &&
      offsetYEntries.length === 0 &&
      alignEntries.length === 0
    )
      return;

    applyingRef.current = true;
    try {
      for (const [key, value] of textEntries) {
        if (activeEditRef.current && activeEditRef.current.key === key) continue;
        const el = resolveElementByKey(key, locale, pathname);
        if (!el) continue;
        if (el.dataset.souqOrigText === undefined) {
          el.dataset.souqOrigText = readElementText(el);
        }
        writeElementText(el, value);
      }
      for (const [key, sizePx] of fontEntries) {
        if (activeEditRef.current && activeEditRef.current.key === key) continue;
        const el = resolveElementByKey(key, locale, pathname);
        if (!el) continue;
        if (el.dataset.souqOrigFontSize === undefined) {
          el.dataset.souqOrigFontSize = el.style.fontSize || "";
        }
        const targetSize = `${sizePx}px`;
        if (el.style.fontSize !== targetSize) {
          el.style.fontSize = targetSize;
        }
      }
      for (const [key, offsetPx] of offsetYEntries) {
        if (activeEditRef.current && activeEditRef.current.key === key) continue;
        const el = resolveElementByKey(key, locale, pathname);
        if (!el) continue;
        if (el.dataset.souqOrigPos === undefined) {
          el.dataset.souqOrigPos = el.style.position || "";
          el.dataset.souqOrigTop = el.style.top || "";
        }
        if (window.getComputedStyle(el).position === "static") {
          el.style.position = "relative";
        }
        const targetTop = `${offsetPx}px`;
        if (el.style.top !== targetTop) {
          el.style.top = targetTop;
        }
      }
      for (const [key, alignVal] of alignEntries) {
        if (activeEditRef.current && activeEditRef.current.key === key) continue;
        const el = resolveElementByKey(key, locale, pathname);
        if (!el) continue;
        if (el.dataset.souqOrigAlign === undefined) {
          el.dataset.souqOrigAlign = el.style.textAlign || "";
          el.dataset.souqOrigDisplay = el.style.display || "";
          el.dataset.souqOrigWidth = el.style.width || "";
        }
        if (window.getComputedStyle(el).display === "inline" || window.getComputedStyle(el).display === "inline-block") {
          el.style.display = "block";
          el.style.width = "100%";
        }
        if (el.style.textAlign !== alignVal) {
          el.style.textAlign = alignVal;
        }
      }
    } finally {
      applyingRef.current = false;
    }
  }, [locale, pathname]);

  useEffect(() => {
    const hasAnyOverride =
      Object.keys(overrides).length > 0 ||
      Object.keys(fontOverrides).length > 0 ||
      Object.keys(offsetYOverrides).length > 0 ||
      Object.keys(textAlignOverrides).length > 0;
    if (!hasAnyOverride) return;

    applyOverridesToDom();
    const t1 = window.setTimeout(applyOverridesToDom, 220);
    const t2 = window.setTimeout(applyOverridesToDom, 800);

    let debounceId: number | null = null;
    const observer = new MutationObserver(() => {
      if (applyingRef.current) return;
      if (debounceId !== null) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(() => {
        applyOverridesToDom();
      }, 260);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (debounceId !== null) window.clearTimeout(debounceId);
      observer.disconnect();
    };
  }, [applyOverridesToDom, overrides, fontOverrides, offsetYOverrides, textAlignOverrides, pathname]);

  const cleanupEditingElement = useCallback((el: HTMLElement) => {
    el.contentEditable = "false";
    el.removeAttribute("data-souq-editing");
    el.style.outline = "";
    el.style.outlineOffset = "";
    el.style.borderRadius = "";
    el.style.boxShadow = "";
  }, []);

  const commitActiveEdit = useCallback(
    (showToast = true) => {
      const current = activeEditRef.current;
      if (!current) return;
      const nextText = readElementText(current.el);
      cleanupEditingElement(current.el);
      activeEditRef.current = null;
      setActiveEdit(null);

      if (nextText && nextText !== current.previousText) {
        setInlineTextOverride(current.key, nextText);
        if (showToast) {
          notify(
            isAr ? "تم تحديث النص وحفظه مباشرة" : "Text updated & saved live",
            "success",
          );
        }
      } else if (!nextText) {
        writeElementText(current.el, current.previousText);
      }
    },
    [cleanupEditingElement, isAr, notify, setInlineTextOverride],
  );

  const adjustActiveFontSize = useCallback(
    (delta: number) => {
      const current = activeEditRef.current;
      if (!current) return;
      if (current.el.dataset.souqOrigFontSize === undefined) {
        current.el.dataset.souqOrigFontSize = current.el.style.fontSize || "";
      }
      const step = current.fontSizePx >= 64 ? delta * 3 : delta;
      const nextPx = Math.max(10, Math.min(260, Math.round(current.fontSizePx + step)));
      current.el.style.fontSize = `${nextPx}px`;
      setInlineFontSizeOverride(current.key, nextPx);
      const updated: ActiveEditState = { ...current, fontSizePx: nextPx };
      activeEditRef.current = updated;
      setActiveEdit(updated);
    },
    [setInlineFontSizeOverride],
  );

  const adjustActiveOffsetY = useCallback(
    (delta: number) => {
      const current = activeEditRef.current;
      if (!current) return;
      if (current.el.dataset.souqOrigPos === undefined) {
        current.el.dataset.souqOrigPos = current.el.style.position || "";
        current.el.dataset.souqOrigTop = current.el.style.top || "";
      }
      if (window.getComputedStyle(current.el).position === "static") {
        current.el.style.position = "relative";
      }
      const nextY = Math.max(-400, Math.min(400, Math.round(current.offsetYPx + delta)));
      current.el.style.top = `${nextY}px`;
      setInlineOffsetYOverride(current.key, nextY);
      const rect = current.el.getBoundingClientRect();
      const updated: ActiveEditState = {
        ...current,
        offsetYPx: nextY,
        rect: {
          top: Math.max(12, rect.top - 48),
          left: Math.max(12, Math.min(window.innerWidth - 460, rect.left)),
        },
      };
      activeEditRef.current = updated;
      setActiveEdit(updated);
    },
    [setInlineOffsetYOverride],
  );

  const setActiveTextAlign = useCallback(
    (alignVal: "left" | "center" | "right") => {
      const current = activeEditRef.current;
      if (!current) return;
      if (current.el.dataset.souqOrigAlign === undefined) {
        current.el.dataset.souqOrigAlign = current.el.style.textAlign || "";
        current.el.dataset.souqOrigDisplay = current.el.style.display || "";
        current.el.dataset.souqOrigWidth = current.el.style.width || "";
      }
      const compDisp = window.getComputedStyle(current.el).display;
      if (compDisp === "inline" || compDisp === "inline-block") {
        current.el.style.display = "block";
        current.el.style.width = "100%";
      }
      current.el.style.textAlign = alignVal;
      setInlineTextAlignOverride(current.key, alignVal);
      const updated: ActiveEditState = { ...current, textAlign: alignVal };
      activeEditRef.current = updated;
      setActiveEdit(updated);
    },
    [setInlineTextAlignOverride],
  );

  const copyActiveText = useCallback(async () => {
    const current = activeEditRef.current;
    if (!current) return;
    const text = readElementText(current.el);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      notify(isAr ? "تم نسخ النص بنجاح" : "Text copied to clipboard!", "success");
    } catch {
      notify(isAr ? "تعذر النسخ التلقائي" : "Could not copy text", "alert");
    }
  }, [isAr, notify]);

  const cancelActiveEdit = useCallback(() => {
    const current = activeEditRef.current;
    if (!current) return;
    writeElementText(current.el, current.previousText);
    if (current.hadFontOverride && current.previousFontOverride !== undefined) {
      current.el.style.fontSize = `${current.previousFontOverride}px`;
      setInlineFontSizeOverride(current.key, current.previousFontOverride);
    } else if (current.el.dataset.souqOrigFontSize !== undefined) {
      current.el.style.fontSize = current.el.dataset.souqOrigFontSize;
      removeInlineFontSizeOverride(current.key);
    }
    if (current.hadOffsetYOverride && current.previousOffsetYOverride !== undefined) {
      current.el.style.top = `${current.previousOffsetYOverride}px`;
      setInlineOffsetYOverride(current.key, current.previousOffsetYOverride);
    } else if (current.el.dataset.souqOrigPos !== undefined) {
      current.el.style.position = current.el.dataset.souqOrigPos;
      current.el.style.top = current.el.dataset.souqOrigTop || "";
      removeInlineOffsetYOverride(current.key);
    }
    if (current.hadTextAlignOverride && current.previousTextAlignOverride) {
      current.el.style.textAlign = current.previousTextAlignOverride;
      setInlineTextAlignOverride(current.key, current.previousTextAlignOverride);
    } else if (current.el.dataset.souqOrigAlign !== undefined) {
      current.el.style.textAlign = current.el.dataset.souqOrigAlign;
      current.el.style.display = current.el.dataset.souqOrigDisplay || "";
      current.el.style.width = current.el.dataset.souqOrigWidth || "";
      removeInlineTextAlignOverride(current.key);
    }
    cleanupEditingElement(current.el);
    activeEditRef.current = null;
    setActiveEdit(null);
  }, [
    cleanupEditingElement,
    removeInlineFontSizeOverride,
    removeInlineOffsetYOverride,
    removeInlineTextAlignOverride,
    setInlineFontSizeOverride,
    setInlineOffsetYOverride,
    setInlineTextAlignOverride,
  ]);

  const resetActiveEdit = useCallback(() => {
    const current = activeEditRef.current;
    if (!current) return;
    const orig = current.el.dataset.souqOrigText;
    if (orig !== undefined) {
      writeElementText(current.el, orig);
    }
    if (current.el.dataset.souqOrigFontSize !== undefined) {
      current.el.style.fontSize = current.el.dataset.souqOrigFontSize;
    }
    if (current.el.dataset.souqOrigPos !== undefined) {
      current.el.style.position = current.el.dataset.souqOrigPos;
      current.el.style.top = current.el.dataset.souqOrigTop || "";
    }
    if (current.el.dataset.souqOrigAlign !== undefined) {
      current.el.style.textAlign = current.el.dataset.souqOrigAlign;
      current.el.style.display = current.el.dataset.souqOrigDisplay || "";
      current.el.style.width = current.el.dataset.souqOrigWidth || "";
    }
    cleanupEditingElement(current.el);
    removeInlineTextOverride(current.key);
    removeInlineFontSizeOverride(current.key);
    removeInlineOffsetYOverride(current.key);
    removeInlineTextAlignOverride(current.key);
    activeEditRef.current = null;
    setActiveEdit(null);
    notify(
      isAr ? "تمت استعادة النص والحجم والموضع الأصلي" : "Original text, size & position restored",
      "info",
    );
  }, [
    cleanupEditingElement,
    isAr,
    notify,
    removeInlineFontSizeOverride,
    removeInlineOffsetYOverride,
    removeInlineTextOverride,
  ]);

  // Attach double-click inline editor ONLY for authenticated SuperAdmin
  useEffect(() => {
    if (!adminMode || !inlineEditEnabled) {
      if (activeEditRef.current) {
        cancelActiveEdit();
      }
      return;
    }

    // Do not hijack double-click on the login gate itself
    if (pathname.includes("/sp-admin-gate")) return;

    const handleDblClick = (e: MouseEvent) => {
      const targetEl = findEditableTarget(e.target);
      if (!targetEl) return;

      const key = computeDomKey(targetEl, locale, pathname);
      if (!key) return;

      e.preventDefault();
      e.stopPropagation();

      if (activeEditRef.current && activeEditRef.current.el !== targetEl) {
        commitActiveEdit(false);
      }

      if (targetEl.dataset.souqOrigText === undefined) {
        targetEl.dataset.souqOrigText = readElementText(targetEl);
      }

      const previousText = readElementText(targetEl);
      targetEl.contentEditable = "true";
      targetEl.setAttribute("data-souq-editing", "true");
      targetEl.style.outline = "2px solid #C5A86E";
      targetEl.style.outlineOffset = "3px";
      targetEl.style.borderRadius = "6px";
      targetEl.style.boxShadow = "0 0 0 4px rgba(197, 168, 110, 0.22)";
      targetEl.focus();

      // Place caret at end / select text for fast replacement
      try {
        const range = document.createRange();
        range.selectNodeContents(targetEl);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      } catch {
        // ignore selection errors
      }

      const rect = targetEl.getBoundingClientRect();
      const top = Math.max(12, rect.top - 52);
      const left = Math.max(12, Math.min(window.innerWidth - 580, rect.left));
      const computedSize = Math.round(parseFloat(window.getComputedStyle(targetEl).fontSize) || 16);
      const existingFontOverride = fontOverridesRef.current[key];
      const existingOffsetY = offsetYOverridesRef.current[key];
      const existingAlign = textAlignOverridesRef.current[key];

      const nextState: ActiveEditState = {
        el: targetEl,
        key,
        previousText,
        fontSizePx: existingFontOverride ?? computedSize,
        hadFontOverride: existingFontOverride !== undefined,
        previousFontOverride: existingFontOverride,
        offsetYPx: existingOffsetY ?? 0,
        hadOffsetYOverride: existingOffsetY !== undefined,
        previousOffsetYOverride: existingOffsetY,
        textAlign: existingAlign,
        hadTextAlignOverride: existingAlign !== undefined,
        previousTextAlignOverride: existingAlign,
        rect: { top, left },
      };
      activeEditRef.current = nextState;
      setActiveEdit(nextState);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeEditRef.current) return;
      if (e.key === "Escape") {
        e.preventDefault();
        cancelActiveEdit();
      } else if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        commitActiveEdit(true);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const current = activeEditRef.current;
      if (!current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-inline-editor-ui]")) return;
      if (current.el.contains(target)) return;
      commitActiveEdit(true);
    };

    document.addEventListener("dblclick", handleDblClick, true);
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("pointerdown", handlePointerDown, true);

    return () => {
      document.removeEventListener("dblclick", handleDblClick, true);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("pointerdown", handlePointerDown, true);
    };
  }, [
    adminMode,
    inlineEditEnabled,
    locale,
    pathname,
    cancelActiveEdit,
    commitActiveEdit,
  ]);

  if (!adminMode || !inlineEditEnabled) return null;

  return (
    <>
      {/* Floating Save / Cancel / Reset Pill while SuperAdmin is editing a text element live */}
      {activeEdit ? (
        <div
          data-inline-editor-ui="true"
          style={{
            position: "fixed",
            top: activeEdit.rect.top,
            left: activeEdit.rect.left,
            zIndex: 140,
          }}
          className="flex items-center gap-1.5 rounded-full bg-[#0B1F35] px-2.5 py-1.5 text-[11px] font-extrabold text-white shadow-[0_14px_34px_-8px_rgba(0,0,0,0.65)] ring-1 ring-[#C5A86E]/70"
        >
          <span className="inline-flex items-center gap-1 px-1 text-[#DFC388]">
            <PencilLine size={12} />
            <span>{isAr ? "تعديل مباشر" : "Live Edit"}</span>
          </span>
          <span className="h-3.5 w-px bg-white/20" aria-hidden />
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => adjustActiveFontSize(-2)}
              className="rounded-full bg-white/15 px-2 py-0.5 text-[10.5px] font-black text-white transition hover:bg-white/25"
              title={isAr ? "تصغير الخط" : "Decrease font size"}
            >
              A-
            </button>
            <span className="min-w-[34px] text-center font-mono text-[10px] font-bold text-[#7CC8CE]">
              {activeEdit.fontSizePx}px
            </span>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => adjustActiveFontSize(2)}
              className="rounded-full bg-white/15 px-2 py-0.5 text-[10.5px] font-black text-white transition hover:bg-white/25"
              title={isAr ? "تكبير الخط" : "Increase font size"}
            >
              A+
            </button>
          </div>
          <span className="h-3.5 w-px bg-white/20" aria-hidden />
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => adjustActiveOffsetY(e.shiftKey ? -20 : -8)}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              title={isAr ? "تحريك النص للأعلى" : "Move text UP (Shift = 20px)"}
            >
              <ArrowUp size={12} />
            </button>
            <span className="min-w-[34px] text-center font-mono text-[10px] font-bold text-[#DFC388]">
              {activeEdit.offsetYPx > 0 ? `+${activeEdit.offsetYPx}` : activeEdit.offsetYPx}px
            </span>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => adjustActiveOffsetY(e.shiftKey ? 20 : 8)}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              title={isAr ? "تحريك النص للأسفل" : "Move text DOWN (Shift = 20px)"}
            >
              <ArrowDown size={12} />
            </button>
          </div>
          <span className="h-3.5 w-px bg-white/20" aria-hidden />
          <div className="inline-flex items-center gap-0.5">
            {(
              [
                { id: "left", icon: AlignLeft, label: "Left" },
                { id: "center", icon: AlignCenter, label: "Center" },
                { id: "right", icon: AlignRight, label: "Right" },
              ] as const
            ).map((al) => {
              const Icon = al.icon;
              const isAct = activeEdit.textAlign === al.id;
              return (
                <button
                  key={al.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setActiveTextAlign(al.id)}
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition ${
                    isAct
                      ? "bg-[#DFC388] text-[#0B1F35]"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                  title={`Align ${al.label}`}
                >
                  <Icon size={11} />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => void copyActiveText()}
            className="inline-flex h-6 items-center gap-1 rounded-full bg-white/15 px-2 text-[10px] font-bold text-white transition hover:bg-white/25"
            title={isAr ? "نسخ النص" : "Copy text"}
          >
            <Copy size={11} />
            <span className="hidden sm:inline">{isAr ? "نسخ" : "Copy"}</span>
          </button>
          <span className="h-3.5 w-px bg-white/20" aria-hidden />
          <button
            type="button"
            onClick={() => commitActiveEdit(true)}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[10.5px] font-black text-white transition hover:bg-emerald-500"
          >
            <Check size={12} />
            <span>{isAr ? "حفظ" : "Save"}</span>
          </button>
          <button
            type="button"
            onClick={cancelActiveEdit}
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10.5px] font-bold text-white transition hover:bg-white/25"
            title={isAr ? "إلغاء (Esc)" : "Cancel (Esc)"}
          >
            <X size={12} />
          </button>
          {overrides[activeEdit.key] !== undefined ||
          fontOverrides[activeEdit.key] !== undefined ||
          offsetYOverrides[activeEdit.key] !== undefined ||
          textAlignOverrides[activeEdit.key] !== undefined ? (
            <button
              type="button"
              onClick={resetActiveEdit}
              className="inline-flex items-center gap-1 rounded-full bg-rose-600/90 px-2 py-1 text-[10.5px] font-bold text-white transition hover:bg-rose-500"
              title={isAr ? "استعادة الأصل" : "Restore original"}
            >
              <RotateCcw size={11} />
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
