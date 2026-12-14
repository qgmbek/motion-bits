const code = `"use client";

import { motion, useAnimation, useReducedMotion } from "framer-motion";

export default function PixelDissolveButton() {
  const reducedMotion = useReducedMotion();
  const controls = useAnimation();

  const gridSize = 6;
  const total = gridSize * gridSize;

  const handleClick = async () => {
    if (reducedMotion) return;
    await controls.start("collapse");
    await controls.start("initial");
  };

  return (
    <div
      style={{
        minHeight: "var(--preview-content-height, 100vh)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.button
        type="button"
        onHoverStart={() => {
          if (reducedMotion) return;
          controls.start("hover");
        }}
        onHoverEnd={() => {
          controls.start("initial");
        }}
        onFocus={() => {
          if (reducedMotion) return;
          controls.start("hover");
        }}
        onBlur={() => {
          controls.start("initial");
        }}
        onClick={handleClick}
        style={{
          position: "relative",
          padding: "18px 48px",
          fontSize: "18px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          border: "1px solid rgba(255,255,255,0.2)",
          overflow: "hidden",
          cursor: "pointer",
          zIndex: 2,
        }}
      >
        Pixel Dissolve
        {/* Pixels */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: \`repeat(\${gridSize}, 1fr)\`,
            gridTemplateRows: \`repeat(\${gridSize}, 1fr)\`,
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={{
                initial: {
                  opacity: 0,
                  scale: 0.4,
                },
                hover: () => ({
                  opacity: 1,
                  scale: 1,
                  transition: {
                  delay: ((i * 37) % 7) * 0.018,
                    duration: 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }),
                collapse: () => ({
                  opacity: 0,
                  scale: 0,
                  transition: {
                  delay: ((i * 19) % 5) * 0.012,
                    duration: 0.2,
                  },
                }),
              }}
              initial="initial"
              animate={reducedMotion ? "initial" : controls}
              style={{
                background: "rgba(167, 139, 250, 0.56)",
                zIndex: -1,
              }}
            />
          ))}
        </div>
      </motion.button>
    </div>
  );
}`;

export default code;
