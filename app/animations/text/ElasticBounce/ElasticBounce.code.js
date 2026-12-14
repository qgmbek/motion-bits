const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ElasticBounceProps = {
  children?: ReactNode;
};

export default function ElasticBounce({
  children = "Elastic Bounce",
}: ElasticBounceProps) {
  const text = typeof children === "string" ? children : "Elastic Bounce";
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
            y: -200,
            opacity: 0,
            scale: 0.3,
          }}
          whileInView={{
            y: 0,
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            damping: 8,
            stiffness: 200,
            mass: 0.8,
            delay: i * 0.08,
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            whileInView={reducedMotion ? undefined : { y: [0, -4, 0] }}
            viewport={{ once: true }}
            transition={reducedMotion ? undefined : { duration: 1.8, repeat: Infinity, repeatDelay: 3.5 + (i % 5) * 0.2, ease: [0.45, 0, 0.55, 1] }}
          >
            {char === " " ? "\\u00A0" : char}
          </motion.span>
        </motion.span>
      ))}
    </motion.div>
  );
}`;

export default code;
