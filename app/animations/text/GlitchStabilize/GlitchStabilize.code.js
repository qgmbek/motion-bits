const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type GlitchStabilizeProps = {
  children?: ReactNode;
};

export default function GlitchStabilize({
  children = "Glitch Stabilize",
}: GlitchStabilizeProps) {
  const text =
    typeof children === "string" ? children : "Glitch Stabilize";
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      aria-label={text}
      role="text"
      initial={reducedMotion ? false : "glitch"}
      animate="stable"
      variants={{
        glitch: {
          x: [0, -14, 17, -10, 8, -3, 0],
          y: [0, 8, -8, 5, -4, 0],
          scale: [1, 1.025, 0.98, 1.01, 1],
          skewX: [0, -6, 7, -3, 3, 0],
          opacity: [1, 0.45, 1, 0.55, 1],
          filter: ["blur(4px)", "blur(0px)", "blur(2px)", "blur(0px)"],
          transition: {
            duration: 1.15,
            ease: "linear",
          },
        },
        stable: {
          x: 0,
          y: 0,
          scale: 1,
          skewX: 0,
          opacity: 1,
          filter: "blur(0px)",
          transition: {
            duration: 0.4,
            ease: "easeOut",
          },
        },
      }}
      style={{
        position: "relative",
        fontSize: "clamp(2.5rem, 10vw, 5rem)",
        fontWeight: 600,
        letterSpacing: "-0.05em",
      }}
    >
      {/* RED SLICE */}
      <motion.span
        initial={reducedMotion ? false : { x: -40 }}
        aria-hidden="true"
        animate={reducedMotion ? { x: 0, opacity: 0 } : {
          x: [-40, 20, -30, 0],
          clipPath: [
            "inset(0 0 70% 0)",
            "inset(10% 0 40% 0)",
            "inset(0 0 0 0)",
          ],
          opacity: [1, 0.9, 0],
        }}
        transition={{ duration: 1.2, ease: "linear" }}
        style={{
          position: "absolute",
          inset: 0,
          color: "#ff003c",
          mixBlendMode: "screen",
        }}
      >
        {text}
      </motion.span>

      {/* BLUE SLICE */}
      <motion.span
        initial={reducedMotion ? false : { x: 40 }}
        aria-hidden="true"
        animate={reducedMotion ? { x: 0, opacity: 0 } : {
          x: [40, -20, 30, 0],
          clipPath: [
            "inset(50% 0 0 0)",
            "inset(65% 0 10% 0)",
            "inset(0 0 0 0)",
          ],
          opacity: [1, 0.9, 0],
        }}
        transition={{ duration: 1.2, ease: "linear" }}
        style={{
          position: "absolute",
          inset: 0,
          color: "#00eaff",
          mixBlendMode: "screen",
        }}
      >
        {text}
      </motion.span>

      {/* GREEN TELEPORT FLICKER */}
      <motion.span
        aria-hidden="true"
        animate={reducedMotion ? { opacity: 0 } : {
          opacity: [0, 1, 0, 1, 0],
          x: [0, -20, 20, -10, 0],
          y: [0, 10, -10, 0],
        }}
        transition={{
          duration: 1,
          times: [0, 0.15, 0.3, 0.45, 1],
        }}
        style={{
          position: "absolute",
          inset: 0,
          color: "#00ff88",
          mixBlendMode: "screen",
        }}
      >
        {text}
      </motion.span>

      {/* FINAL TEXT */}
      <motion.span
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.2 }}
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}`;

export default code;
