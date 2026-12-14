const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ThreeDRotateProps = {
  children?: ReactNode;
  perspective?: number;
};

export default function ThreeDRotate({
  children = "3D Rotate",
  perspective = 1000,
}: ThreeDRotateProps) {
  const text = typeof children === "string" ? children : "3D Rotate";
  const reducedMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        letterSpacing: "-0.02em",
        perspective: \`\${perspective}px\`,
      }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
            transformStyle: "preserve-3d",
          }}
          initial={{
            opacity: 0,
            rotateX: -90,
            rotateY: (i % 2 === 0 ? 1 : -1) * 45,
            scale: 0.5,
          }}
          whileInView={{
            opacity: 1,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: i * 0.1,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          <motion.span
            style={{ display: "inline-block", transformStyle: "preserve-3d" }}
            whileInView={reducedMotion ? undefined : { rotateY: [0, 4, 0, -4, 0] }}
            viewport={{ once: true }}
            transition={reducedMotion ? undefined : { duration: 3.5, repeat: Infinity, repeatDelay: 2.5, ease: [0.45, 0, 0.55, 1] }}
          >
            {char === " " ? "\\u00A0" : char}
          </motion.span>
        </motion.span>
      ))}
    </motion.div>
  );
}`;

export default code;
