const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const ECHOES = [
  { color: "rgba(167, 139, 250, 0.78)", delay: 0 },
  { color: "rgba(110, 231, 183, 0.58)", delay: 0.18 },
];

export default function EchoButton() {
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
        style={{
          position: "relative",
          width: 260,
          height: 64,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: 0,
        }}
      >
        {ECHOES.map((echo, index) => (
          <motion.span
            key={index}
            variants={{
              initial: { opacity: 0, scale: 1 },
              hover: {
                opacity: [0.55, 0],
                scale: [1, 1.16],
                transition: {
                  duration: 0.65,
                  delay: echo.delay,
                  ease: EASE,
                },
              },
            }}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 12,
              border: \`1px solid \${echo.color}\`,
              pointerEvents: "none",
            }}
          />
        ))}

        <motion.span
          variants={{
            initial: {
              backgroundColor: "rgba(139, 124, 246, 0.06)",
              boxShadow: "inset 0 0 0 1px rgba(196, 181, 253, 0.3)",
            },
            hover: {
              backgroundColor: "rgba(139, 124, 246, 0.16)",
              boxShadow: "inset 0 0 0 1px rgba(221, 214, 254, 0.52), 0 0 28px rgba(139, 124, 246, 0.16)",
              transition: { duration: 0.35, ease: EASE },
            },
          }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.span
            variants={{
              initial: { color: "#eeeaff" },
              hover: {
                color: "#ffffff",
                transition: { delay: 0.1, duration: 0.3 },
              },
            }}
            style={{
              fontSize: "14px",
              textTransform: "uppercase",
              fontWeight: 600,
              letterSpacing: "0.15em",
              fontFamily: "Inter, system-ui, -apple-system, sans-serif",
            }}
          >
            Echo Button
          </motion.span>
        </motion.span>
      </motion.button>
    </div>
  );
}`;

export default code;
