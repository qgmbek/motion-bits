const code = `"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type SplitRevealProps = {
  children?: ReactNode;
};

export default function SplitReveal({
  children = "Split Reveal",
}: SplitRevealProps) {
  const text = typeof children === "string" ? children : "Split Reveal";
  const characters = Array.from(text);

  return (
    <motion.div
      aria-label={text}
      role="text"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        display: "inline-block",
        lineHeight: 1.15,
      }}
    >
      {characters.map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            overflow: "clip",
            display: "inline-block",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            variants={{
              hidden: {
                y: "120%",
                filter: "blur(8px)",
              },
              visible: {
                y: "0%",
                filter: "blur(0px)",
              },
            }}
            transition={{
              duration: 0.62,
              ease: [0.22, 1, 0.36, 1],
              delay: Math.min(i * 0.028, 0.7),
            }}
          >
            {char === " " ? "\\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}`;

export default code;
