const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SwingButton() {
  const reducedMotion = useReducedMotion();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "var(--preview-content-height, 100vh)",
      }}
    >
      <motion.button
        type="button"
        initial={reducedMotion ? false : "initial"}
        whileHover={reducedMotion ? undefined : "hover"}
        whileFocus={reducedMotion ? undefined : "hover"}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        variants={{
          initial: { rotate: 0 },
          hover: {
            rotate: [0, -3.5, 3, -2.5, 2, -1, 0],
            transition: { duration: 1.8, repeat: reducedMotion ? 0 : Infinity, ease: [0.45, 0, 0.55, 1] },
          },
        }}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 240,
          height: 64,
          background: "linear-gradient(145deg, #222233, #1b1b27)",
          border: "1px solid rgba(167, 139, 250, 0.24)",
          boxShadow: "0 10px 28px rgba(20, 18, 42, 0.28)",
          borderRadius: 12,
          transformOrigin: "50% -30%",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <motion.span
          variants={{
            initial: { color: "#eeeaff", letterSpacing: "0.1em" },
            hover: {
              color: "#c4b5fd",
              letterSpacing: "0.15em",
              transition: { duration: 0.3 },
            },
          }}
          style={{
            fontSize: "14px",
            textTransform: "uppercase",
            fontWeight: 600,
            fontFamily: "Inter, system-ui, -apple-system, sans-serif",
          }}
        >
          Swing Button
        </motion.span>
      </motion.button>
    </div>
  );
}`;

export default code;
