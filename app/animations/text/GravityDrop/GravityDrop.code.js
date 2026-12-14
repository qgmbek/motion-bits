const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type GravityDropProps = {
  children?: ReactNode;
};

export default function GravityDrop({
  children = "Gravity Drop",
}: GravityDropProps) {
  const text = typeof children === "string" ? children : "Gravity Drop";
  const reducedMotion = useReducedMotion();
  const characters = Array.from(text);
  return (
    <div
      style={{
        overflow: "hidden",
        letterSpacing: "-0.03em",
      }}
    >
      <motion.div
        aria-label={text}
        role="text"
        initial={reducedMotion ? false : "hidden"}
        whileInView={reducedMotion ? undefined : "visible"}
        viewport={{ once: true }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.06,
              delayChildren: 0.2,
            },
          },
        }}
      >
        {characters.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: {
                y: -120,
                opacity: 0,
              },
              visible: {
                y: 0,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 500,
                  damping: 18,
                  mass: 0.8,
                },
              },
            }}
            style={{
              display: "inline-block",
              marginRight: char === " " ? "0.35em" : "0",
            }}
            aria-hidden="true"
          >
            {char}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}`;

export default code;
