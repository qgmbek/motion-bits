const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ClipPathRevealProps = {
  children?: ReactNode;
};

export default function ClipPathReveal({
  children = "Clip Path Reveal",
}: ClipPathRevealProps) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : { clipPath: "inset(0 100% 0 0)", opacity: 0 }}
      whileInView={reducedMotion ? undefined : { clipPath: "inset(0 0% 0 0)", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ letterSpacing: "-0.03em", display: "inline-block" }}
    >
      {children}
    </motion.div>
  );
}`;

export default code;
