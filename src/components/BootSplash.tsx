"use client";

import { useEffect } from "react";

/** Hides the CSS boot skeleton after first paint — smooth fade, no blank flash. */
export function BootSplash() {
  useEffect(() => {
    const ready = () => document.documentElement.classList.add("is-ready");

    const kick = () => {
      if (typeof window !== "undefined" && "requestAnimationFrame" in window) {
        requestAnimationFrame(() => requestAnimationFrame(ready));
      } else {
        ready();
      }
    };

    if (document.readyState === "complete") {
      kick();
    } else {
      window.addEventListener("load", kick, { once: true });
    }

    /* Safety: never leave skeleton stuck if load hangs */
    const t = window.setTimeout(ready, 900);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", kick);
    };
  }, []);

  return (
    <div className="boot-skeleton" aria-hidden="true">
      <div className="boot-skeleton-inner">
        <div className="boot-skel-bar boot-skel-top" />
        <div className="boot-skel-hero">
          <div className="boot-skel-col">
            <div className="boot-skel-line w-24" />
            <div className="boot-skel-line w-80" />
            <div className="boot-skel-line w-60" />
            <div className="boot-skel-btns">
              <span className="boot-skel-pill" />
              <span className="boot-skel-pill ghost" />
            </div>
          </div>
          <div className="boot-skel-card" />
        </div>
      </div>
    </div>
  );
}
