const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children?: string };

export default function InkBleed({ children = "Ink Bleed" }: Props) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : { clipPath: "circle(0% at 50% 50%)", filter: "blur(8px)" }}
      whileInView={reducedMotion ? undefined : { clipPath: "circle(80% at 50% 50%)", filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, .3, 1] }}
      style={{ display: "inline-block" }}
    >
      {children}
    </motion.div>
  );
}`;

export default code;
