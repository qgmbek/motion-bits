const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type WaveTextProps = {
  children?: ReactNode;
};

export default function WaveText({
  children = "Wave Text Animation",
}: WaveTextProps) {
  const text = typeof children === "string" ? children : "Wave Text Animation";
  const reducedMotion = useReducedMotion();
  const characters = Array.from(text);
  return (
    <div
      style={{
        letterSpacing: "-0.02em",
      }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
          aria-hidden="true"
          whileInView={reducedMotion ? { y: 0, rotate: 0, opacity: 1 } : {
            y: [0, -20, 0],
            rotate: [0, -2, 0],
            opacity: [0.88, 1, 0.88],
          }}
          viewport={{ once: true }}
          transition={{
            duration: 2.2,
            repeat: reducedMotion ? 0 : Infinity,
            ease: [0.45, 0, 0.55, 1],
            delay: i * 0.055,
          }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
