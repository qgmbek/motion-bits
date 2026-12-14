const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ElasticTextProps = {
  children?: ReactNode;
};

export default function ElasticText({
  children = "Elastic Text",
}: ElasticTextProps) {
  const text = typeof children === "string" ? children : "Elastic Text";
  const reducedMotion = useReducedMotion();
  const characters = Array.from(text);
  return (
    <div
      style={{
        letterSpacing: "-0.03em",
      }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
          initial={reducedMotion ? false : { y: 0, scaleY: 1 }}
          whileInView={reducedMotion ? undefined : { y: -18, scaleY: 1.12 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 190,
            damping: 18,
            mass: 0.7,
            delay: Math.min(i * 0.045, 0.7),
            // !! uncomment below lines for infinitly repeated animation !!
            // repeat: Infinity,
            // repeatType: "mirror",
            // repeatDelay: 0.6,
          }}
          aria-hidden="true"
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}`;

export default code;
