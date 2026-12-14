const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function SlideArrowButton() {
  const reducedMotion = useReducedMotion();
  return (
    <div
      style={{
        height: "100%",
        minHeight: 280,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.button
        type="button"
        initial={reducedMotion ? false : "rest"}
        whileHover={reducedMotion ? undefined : "hover"}
        whileFocus={reducedMotion ? undefined : "hover"}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "16px 28px",
          borderRadius: 999,
          border: "1px solid rgba(167,139,250,0.3)",
          background: "linear-gradient(135deg, #202033, #29263e)",
          color: "#eeeaff",
          boxShadow: "0 8px 24px rgba(35, 30, 68, 0.3)",
          fontSize: 15,
          fontWeight: 500,
          cursor: "pointer",
        }}
      >
        <motion.span variants={{ rest: { x: 0 }, hover: { x: -3 } }}>Get Started</motion.span>
        <motion.span
          variants={{
            rest: { x: -8, opacity: 0 },
            hover: { x: 0, opacity: 1, transition: { duration: 0.25 } },
          }}
          style={{ display: "flex", alignItems: "center" }}
        >
          <ArrowRight size={18} />
        </motion.span>
      </motion.button>
    </div>
  );
}`;

export default code;
