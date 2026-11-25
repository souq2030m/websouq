"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function WordRotator({
  words,
  intervalMs = 2400,
  className = "",
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const list = words.filter(Boolean);
  const longest = list.reduce((a, b) => (a.length >= b.length ? a : b), list[0] ?? "");

  useEffect(() => {
    if (list.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [list, intervalMs]);

  const word = list[index] ?? list[0] ?? "";

  if (!word) return null;

  return (
    <span className={`word-rotator ${className}`}>
      <span className="word-rotator-sizer" aria-hidden>
        {longest}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="word-rotator-word"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
