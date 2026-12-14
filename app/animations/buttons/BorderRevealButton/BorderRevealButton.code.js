const code = `"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function BorderRevealButton() {
  const reducedMotion = useReducedMotion();
  const width = 300;
  const height = 64;
  const strokeWidth = 2;
  const radius = 12;

  const perimeter = 2 * (width - strokeWidth) + 2 * (height - strokeWidth);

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
          width: width,
          height: height,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <svg
          width="100%"
          height={height}
          viewBox={\`0 0 \${width} \${height}\`}
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          <motion.rect
            x={strokeWidth / 2}
            y={strokeWidth / 2}
            width={width - strokeWidth}
            height={height - strokeWidth}
            rx={radius}
            ry={radius}
            fill="transparent"
            stroke="#e6e6e6"
            strokeWidth={strokeWidth}
            strokeDasharray={perimeter}
            strokeDashoffset={reducedMotion ? 0 : perimeter}
            variants={{
              hover: {
                strokeDashoffset: 0,
                transition: {
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          />
        </svg>

        <motion.span
          variants={{
            initial: {
              opacity: 0.4,
              y: 6,
              letterSpacing: "0.1em",
            },
            hover: {
              opacity: 1,
              y: 0,
              transition: {
                delay: 0.48,
                duration: 0.32,
                ease: "easeOut",
              },
            },
          }}
          style={{
            position: "relative",
            zIndex: 1,
            color: "#e6e6e6",
            fontSize: "14px",
            textTransform: "uppercase",
            fontWeight: 500,
            letterSpacing: "0.15em",
            fontFamily: "Inter, system-ui, -apple-system, sans-serif",
          }}
        >
          Border Reveal Button
        </motion.span>
      </motion.button>
    </div>
  );
}`;

export default code;
