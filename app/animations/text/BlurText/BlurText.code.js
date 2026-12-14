const code = `"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type BlurTextProps = {
  children?: ReactNode;
  playing?: boolean;
};

const hidden = { opacity: 0, filter: "blur(16px)", y: 20 };
const visible = { opacity: 1, filter: "blur(0px)", y: 0 };

export default function BlurText({
  children = "Blur Text Animation",
  playing,
}: BlurTextProps) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={playing === false || reducedMotion ? false : hidden}
      whileInView={playing === undefined && !reducedMotion ? visible : undefined}
      animate={playing !== undefined && !reducedMotion ? visible : undefined}
      viewport={{ once: true }}
      transition={{
        duration: 0.95,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        letterSpacing: "-0.02em",
      }}
    >
      {children}
    </motion.div>
  );
}`;

export default code;
