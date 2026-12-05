const code = `"use client";

import { motion } from "framer-motion";

export default function SwingButton() {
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
        variants={{
          initial: { rotate: 0 },
          hover: {
            rotate: [0, -3.5, 3, -2.5, 2, -1, 0],
            transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
          },
        }}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 240,
          height: 64,
          background: "#141419",
          border: "1px solid rgba(230, 230, 230, 0.14)",
          borderRadius: 12,
          transformOrigin: "50% -30%",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <motion.span
          variants={{
            initial: { color: "#e6e6e6", letterSpacing: "0.1em" },
            hover: {
              color: "#ffffff",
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
}
`;

export default code;
