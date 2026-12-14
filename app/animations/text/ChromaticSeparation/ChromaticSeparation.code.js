const code = `"use client";

import { motion } from "framer-motion";

type Props = { children?: string };

export default function ChromaticSeparation({ children = "Chromatic" }: Props) {
  const characters = Array.from(children);
  return (
    <motion.div aria-label={children} role="text" tabIndex={0} whileHover="hover" whileFocus="hover" style={{ position: "relative", display: "inline-block", outlineOffset: "0.15em" }}>
      {[
        { c: "#ff3158", x: -4 },
        { c: "#36e7ff", x: 4 },
      ].map((layer, i) => (
        <motion.span key={i} aria-hidden="true" variants={{ rest: { x: 0, opacity: 0 }, hover: { x: layer.x, opacity: .5 } }}
          initial="rest"
          transition={{ duration: .34, ease: [0.22, 1, .36, 1] }}
          style={{ position: "absolute", inset: 0, color: layer.c, pointerEvents: "none" }}>
          {children}
        </motion.span>
      ))}
      <span aria-hidden="true">{characters.join("")}</span>
    </motion.div>
  );
}`;

export default code;
