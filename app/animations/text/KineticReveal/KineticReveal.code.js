const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type KineticRevealProps = {
  children?: ReactNode;
};

export default function KineticText({
  children = "Kinetic Reveal",
}: KineticRevealProps) {
  const text = typeof children === "string" ? children : "Kinetic Reveal";
  const reducedMotion = useReducedMotion();
  const characters = Array.from(text);
  return (
    <motion.div
      aria-label={text}
      role="text"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.04,
          },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      style={{
        gap: "0.08em",
        letterSpacing: "-0.04em",
      }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: {
              y: "120%",
              rotate: 12,
              opacity: 0,
            },
            show: {
              y: "0%",
              rotate: 0,
              opacity: 1,
              transition: {
                type: "spring" as const,
                damping: 14,
                stiffness: 180,
                mass: 0.6,
              },
            },
          }}
          style={{
            display: "inline-block",
            willChange: "transform",
          }}
          aria-hidden="true"
          animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={reducedMotion ? undefined : {
            repeat: Infinity,
            repeatDelay: 4 + (i % 5) * 0.12,
            duration: 1.8,
            ease: [0.45, 0, 0.55, 1],
          }}
        >
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
}`;

export default code;
