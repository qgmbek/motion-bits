const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type BlueprintWireframeProps = {
  children?: ReactNode;
};

export default function BlueprintWireframe({
  children = "Blueprint Wireframe Text",
}: BlueprintWireframeProps) {
  const text =
    typeof children === "string" ? children : "Blueprint Wireframe Text";
  const reducedMotion = useReducedMotion();

  return (
    <svg
      width="100%"
      height="200"
      viewBox="0 0 900 200"
      role="img"
      aria-label={text}
      preserveAspectRatio="xMidYMid meet"
      style={{ overflow: "visible" }}
    >
      <motion.text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="monospace"
        fill="transparent"
        stroke="#5fb9ff"
        strokeWidth="2"
        strokeDasharray="600"
        strokeDashoffset={reducedMotion ? 0 : 600}
        style={{
          filter: "drop-shadow(0 0 6px rgba(95,185,255,0.6))",
          letterSpacing: "2px",
        }}
        initial={reducedMotion ? false : { strokeDashoffset: 600 }}
        whileInView={reducedMotion ? undefined : { strokeDashoffset: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.65,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {text}
      </motion.text>

      <motion.text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="monospace"
        fill="#e6f4ff"
        opacity={reducedMotion ? 1 : 0}
        style={{
          letterSpacing: "2px",
          filter: "drop-shadow(0 0 12px rgba(95,185,255,0.35))",
        }}
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={reducedMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: 1.55,
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {text}
      </motion.text>
    </svg>
  );
}`;

export default code;
