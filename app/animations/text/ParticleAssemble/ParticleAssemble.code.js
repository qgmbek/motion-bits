const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ParticleAssembleProps = {
  children?: ReactNode;
  particleCount?: number;
};

export default function ParticleAssemble({
  children = "Particle Assemble",
}: ParticleAssembleProps) {
  const text = typeof children === "string" ? children : "Particle Assemble";
  const reducedMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        letterSpacing: "-0.02em",
      }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
          initial={{
            opacity: 0,
            scale: 0,
            rotate: ((i * 37 + 11) % 101) / 100 * 360,
            x: (((i * 53 + 17) % 101) / 100 - 0.5) * 200,
            y: (((i * 29 + 23) % 101) / 100 - 0.5) * 200,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            x: 0,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1.5,
            delay: i * 0.1,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            whileInView={reducedMotion ? undefined : { scale: [1, 1.02, 1] }}
            viewport={{ once: true }}
            transition={reducedMotion ? undefined : { duration: 2.4, repeat: Infinity, repeatDelay: 2.5, ease: [0.45, 0, 0.55, 1] }}
          >
            {char === " " ? "\\u00A0" : char}
          </motion.span>
        </motion.span>
      ))}
    </motion.div>
  );
}`;

export default code;
