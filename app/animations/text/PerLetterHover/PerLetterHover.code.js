const code = `"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";

type PerLetterHoverProps = {
  children?: ReactNode;
};

export default function PerLetterHover({
  children = "Per Letter Hover",
}: PerLetterHoverProps) {
  const text =
    typeof children === "string" ? children : "Per Letter Hover";
  const characters = Array.from(text);

  return (
    <div aria-label={text} role="text" data-demo-action-hint="Hover over a letter">
      {characters.map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{
            display: "inline-block",
            cursor: "pointer",
            marginRight: char === " " ? "0.24em" : "0",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(i * 0.018, 0.55), duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{
            scale: 1.06,
            y: -2,
            textShadow: "0 0 14px currentColor",
          }}
        >
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
