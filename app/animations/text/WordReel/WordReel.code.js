const code = `"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type WordReelProps = {
  children?: string;
  words?: string[];
  interval?: number;
};

const DEFAULT_WORDS = ["move", "clear", "quiet"];
const EASE = [0.16, 1, 0.3, 1] as const;

export default function WordReel({
  children = "Make it",
  words = DEFAULT_WORDS,
  interval = 2400,
}: WordReelProps) {
  const reduce = useReducedMotion();
  const reel = words.filter((word) => word.length > 0);
  const list = reel.length > 0 ? reel : DEFAULT_WORDS;
  const widestWord = list.reduce((widest, word) => (word.length > widest.length ? word : widest), "");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce !== false || list.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % list.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [interval, list.length, reduce]);

  const word = list[index % list.length];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        justifyContent: "center",
        flexWrap: "wrap",
        columnGap: "0.28em",
        rowGap: "0.08em",
        lineHeight: 1.05,
        letterSpacing: "-0.045em",
      }}
    >
      <span>{children}</span>
      <motion.span
        aria-live="polite"
        style={{
          display: "inline-grid",
          overflow: "hidden",
          lineHeight: 1.15,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            gridArea: "1 / 1",
            display: "inline-block",
            visibility: "hidden",
            whiteSpace: "nowrap",
            paddingBottom: "0.14em",
          }}
        >
          {widestWord}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={\`\${index}-\${word}\`}
            style={{
              gridArea: "1 / 1",
              display: "inline-block",
              position: "relative",
              whiteSpace: "nowrap",
              paddingBottom: "0.14em",
            }}
            initial={reduce ? { y: "0%" } : { y: "108%" }}
            animate={{ y: "0%" }}
            exit={reduce ? { y: "0%" } : { y: "-108%" }}
            transition={{ duration: reduce ? 0 : 0.62, ease: EASE }}
          >
            {word}
            <motion.span
              aria-hidden
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0 : 0.48, ease: EASE, delay: reduce ? 0 : 0.14 }}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: "0.02em",
                height: "0.055em",
                borderRadius: "999px",
                background: "currentColor",
                transformOrigin: "0% 50%",
                opacity: 0.9,
              }}
            />
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
}`;

export default code;
