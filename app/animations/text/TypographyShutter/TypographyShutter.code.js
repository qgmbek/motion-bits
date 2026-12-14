const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children?: string };

export default function TypographyShutter({ children = "Shutter Reveal" }: Props) {
  const reducedMotion = useReducedMotion();
  return (
    <div style={{ position: "relative", display: "inline-block", overflow: "hidden" }}>
      <motion.div aria-label={children} role="text"
        initial={reducedMotion ? false : { y: 18, opacity: 0 }}
        whileInView={reducedMotion ? undefined : { y: 0, opacity: 1 }} viewport={{ once: true }}
        transition={{ duration: .62, ease: [0.22, 1, .36, 1] }}>
        {children}
      </motion.div>
      {!reducedMotion && <motion.div initial={{ scaleY: 1 }} whileInView={{ scaleY: 0 }} viewport={{ once: true }}
        transition={{ duration: .62, ease: [0.22, 1, .36, 1] }}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, background: "currentColor", transformOrigin: "top" }} />}
    </div>
  );
}`;

export default code;
