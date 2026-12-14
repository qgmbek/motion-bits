const code = `"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type RevealProps = {
  text?: string;
};

export default function Reveal({
  text = "Crafting immersive interfaces where motion feels intentional, not decorative.",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const reducedMotion = useReducedMotion();

  const letters = Array.from(text);

  return (
    <div
      ref={ref}
      aria-label={text}
      role="text"
      style={{
        display: "inline-block",
        fontSize: "1.5rem",
        lineHeight: 1.6,
        color: "#eaeaea",
        maxWidth: "600px",
      }}
    >
      {letters.map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{
            display: "inline-block",
            whiteSpace: char === " " ? "pre" : "normal",
          }}
          initial={reducedMotion ? false : { opacity: 0.25, y: 3 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.48,
            delay: Math.min(i * 0.012, 0.6),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
