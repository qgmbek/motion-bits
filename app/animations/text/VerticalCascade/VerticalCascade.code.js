const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children?: string };

export default function VerticalCascade({ children = "Vertical Cascade" }: Props) {
  const reducedMotion = useReducedMotion();
  const characters = Array.from(children);
  return (
    <div aria-label={children} role="text" style={{ display: "inline-block" }}>
      {characters.map((char, i) => (
        <motion.span key={i} style={{ display: "inline-block" }}
          aria-hidden="true"
          initial={reducedMotion ? false : { y: -28, rotate: -60, opacity: 0, filter: "blur(3px)" }}
          whileInView={reducedMotion ? undefined : { y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(i * .035, .65), duration: .62, ease: [0.22, 1, .36, 1] }}>
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
