const code = `"use client";

import { motion } from "framer-motion";

type Props = { children?: string };

export default function CharacterOrbit({ children = "Character Orbit" }: Props) {
  const characters = Array.from(children);
  return (
    <div aria-label={children} role="text" style={{ display: "inline-block" }}>
      {characters.map((char, i) => (
        <motion.span key={i} style={{ display: "inline-block" }}
          aria-hidden="true"
          initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
          whileInView={{ x: [0, 8, -5, 0], y: [0, -12, 6, 0], rotate: [0, 32, -18, 0], opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(i * .035, .65), duration: .9, ease: [0.22, 1, .36, 1] }}>
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
