const code = `"use client";

import { ReactNode, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const WORDS = ["Good", "Bad", "Devil", "Doom", "Hell", "Angel"];

const TRANSITION_DURATION = 0.8;
const STAGGER_DELAY = 0.025;

type WordMorphProps = {
  children?: ReactNode;
};

export default function WordMorph({ children }: WordMorphProps) {
  const words =
    typeof children === "string" && children.trim().length ? [children] : WORDS;
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || words.length < 2) return;
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [reducedMotion, words.length]);

  const getCharacters = (word: string) => {
    const chars = Array.from(word);
    const charCounts: Record<string, number> = {};

    return chars.map((char, i) => {
      const count = charCounts[char] || 0;
      charCounts[char] = count + 1;

      return {
        id: \`\${char}-\${count}\`,
        char,
        index: i,
      };
    });
  };

  const characters = getCharacters(words[index]);

  return (
    <motion.div
      aria-label={words[index]}
      role="text"
      initial={reducedMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        letterSpacing: "-0.025em",
        lineHeight: "1",
        margin: "0",
        position: "relative",
        zIndex: 10,
      }}
    >
      <span aria-hidden="true"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: "0",
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          borderWidth: "0",
        }}
      >
        {words[index]}
      </span>

      <AnimatePresence mode="popLayout">
        {characters.map((item) => (
          <motion.span
            key={item.id}
            aria-hidden="true"
            layoutId={item.id}
            initial={reducedMotion ? false : {
              opacity: 0,
              y: 50,
              filter: "blur(10px)",
              scale: 1.5,
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              scale: 1,
            }}
            exit={reducedMotion ? { opacity: 0 } : {
              opacity: 0,
              y: -50,
              filter: "blur(10px)",
              scale: 0.5,
            }}
            transition={{
              duration: reducedMotion ? 0 : TRANSITION_DURATION,
              ease: [0.32, 0.72, 0, 1],
              delay: item.index * STAGGER_DELAY,
            }}
            style={{
              display: "inline-block",
              position: "relative",
              willChange: reducedMotion ? undefined : "transform, opacity, filter",
            }}
          >
            {item.char}
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}`;

export default code;
