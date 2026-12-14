const code = `"use client";

import { motion } from "framer-motion";

type Props = { children?: string };

export default function RollingBaseline({ children = "Rolling Baseline" }: Props) {
  const characters = Array.from(children);
  return (
    <div aria-label={children} role="text" style={{ display: "inline-block" }}>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: "inline-block" }}
          initial={{ y: i % 2 ? 45 : -45, rotate: i % 2 ? 8 : -8, opacity: 0 }}
          whileInView={{ y: 0, rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: Math.min(i * .03, .55),
            duration: .62,
            ease: [0.22, 1, .36, 1],
          }}
        >
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
