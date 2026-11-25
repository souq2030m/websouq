"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
  external?: boolean;
  successLabel: string;
};

export function SuccessLink({ href, className = "", children, external, successLabel }: Props) {
  const [burst, setBurst] = useState(false);

  function trigger() {
    setBurst(true);
    window.setTimeout(() => setBurst(false), 900);
  }

  const shared = {
    className: `relative overflow-hidden ${className}`,
    onClick: trigger,
  };

  const content = (
    <>
      <AnimatePresence mode="wait" initial={false}>
        {burst ? (
          <motion.span
            key="ok"
            initial={{ opacity: 0, scale: 0.7, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2"
          >
            <Check size={17} strokeWidth={2.6} />
            {successLabel}
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="inline-flex items-center gap-2"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {burst ? (
          <motion.span
            key="ring"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            initial={{ boxShadow: "0 0 0 0 rgba(62,196,190,0.45)" }}
            animate={{ boxShadow: "0 0 0 14px rgba(62,196,190,0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} {...shared}>
      {content}
    </Link>
  );
}
