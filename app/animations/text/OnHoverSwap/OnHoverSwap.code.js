const code = `"use client";

import { motion } from "framer-motion";
import { ReactNode, useMemo } from "react";

type OnHoverSwapProps = {
  children?: ReactNode;
};

export default function OnHoverSwap({
  children = "Hover Character Swap|Design and Build",
}: OnHoverSwapProps) {
  const { from, to } = useMemo(() => {
    if (typeof children !== "string") {
      return { from: "Hover Character Swap", to: "Design and Build" };
    }

    const [a, b] = children.split("|");
    return {
      from: (a ?? "").trim() || "Hover Character Swap",
      to: (b ?? "").trim() || "Design and Build",
    };
  }, [children]);
  const maxLength = Math.max(from.length, to.length);

  return (
    <motion.div
      aria-label={\`\${from}. Hover or focus to switch to \${to}.\`}
      role="text"
      data-demo-action-hint="Hover or focus to swap the text"
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      style={{
        display: "inline-flex",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontSize: "32px",
        fontWeight: 500,
        lineHeight: 1,
      }}
    >
      {Array.from({ length: maxLength }).map((_, i) => {
        const fromChar = from[i] || " ";
        const toChar = to[i] || " ";

        return (
          <span
            key={i}
            style={{
              position: "relative",
              display: "inline-block",
              width: "1em",
              height: "1em",
            }}
          >
            {/* FROMs */}
            <motion.span
              variants={{
                rest: { opacity: 1, y: 0, filter: "blur(0px)" },
                hover: { opacity: 0, y: -7, filter: "blur(2px)" },
              }}
              aria-hidden="true"
              transition={{ duration: 0.32, delay: i * 0.012, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {fromChar}
            </motion.span>

            {/* TO */}
            <motion.span
              variants={{
                rest: { opacity: 0, y: 7, filter: "blur(2px)" },
                hover: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              transition={{ duration: 0.32, delay: i * 0.012, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-hidden="true"
            >
              {toChar}
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
}`;

export default code;
