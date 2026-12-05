const code = `"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const ECHOES = [
  { color: "rgba(129, 140, 248, 0.8)", delay: 0 },
  { color: "rgba(34, 211, 238, 0.6)", delay: 0.18 },
];

export default function EchoButton() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <motion.button
        initial="initial"
        whileHover="hover"
        whileTap={{ scale: 0.98 }}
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
                  duration: 0.8,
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
              backgroundColor: "rgba(20, 20, 25, 0)",
              boxShadow: "inset 0 0 0 1px rgba(230, 230, 230, 0.16)",
            },
            hover: {
              backgroundColor: "rgba(99, 102, 241, 0.12)",
              boxShadow: "inset 0 0 0 1px rgba(230, 230, 230, 0.35)",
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
              initial: { color: "#e6e6e6" },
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
}
`;

export default code;
