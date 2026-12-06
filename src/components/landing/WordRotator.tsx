"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { easeOutExpo } from "@/lib/motion";

export function WordRotator({
  words,
  intervalMs = 2600,
  className = "",
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const wordsKey = words.join("|");
  const list = useMemo(() => wordsKey.split("|").filter(Boolean), [wordsKey]);
  const [index, setIndex] = useState(0);
  const longest = list.reduce((a, b) => (a.length >= b.length ? a : b), list[0] ?? "");

  useEffect(() => {
    if (reduce || list.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [list, intervalMs, reduce]);

  const word = list[index] ?? list[0] ?? "";
  if (!word) return null;

  if (reduce) {
    return <span className={`word-rotator ${className}`}>{list[0]}</span>;
  }

  return (
    <span className={`word-rotator ${className}`}>
      <span className="word-rotator-sizer" aria-hidden>
        {longest}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ y: "55%", opacity: 0, filter: "blur(3px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-55%", opacity: 0, filter: "blur(3px)" }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          className="word-rotator-word"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
