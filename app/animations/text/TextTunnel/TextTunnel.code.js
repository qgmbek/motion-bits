const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children?: string };

export default function TextTunnel({ children = "Perspective Tunnel" }: Props) {
  const reducedMotion = useReducedMotion();
  const characters = Array.from(children);
  return (
    <div aria-label={children} role="text" style={{ perspective: 700, display: "inline-block" }}>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: "inline-block", transformOrigin: "50% 50%", whiteSpace: "pre" }}
          initial={reducedMotion ? false : { z: -420, scale: .35, opacity: 0, rotateX: 45 }}
          whileInView={reducedMotion ? undefined : { z: 0, scale: 1, opacity: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(i * .03, .55), duration: .82, ease: [0.16, 1, .3, 1] }}
        >
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
