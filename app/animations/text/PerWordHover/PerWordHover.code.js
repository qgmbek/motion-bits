const code = `"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";

type PerWordHoverProps = {
  children?: ReactNode;
};

export default function PerWordHover({ children = "Per Word Hover" }: PerWordHoverProps) {
  const text = typeof children === "string" ? children : "Per Word Hover";
  const words = text.trim().split(/\\s+/u).filter(Boolean);

  return (
    <div aria-label={text} role="text" data-demo-action-hint="Hover over a word" style={{ display: "inline-flex", flexWrap: "wrap", columnGap: "0.32em", rowGap: "0.12em" }}>
      {words.map((word, wi) => (
        <motion.span
          key={wi}
          aria-hidden="true"
          style={{ display: "inline-block" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(wi * 0.045, 0.25), duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2, scale: 1.025, color: "rgb(208, 0, 255)" }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
