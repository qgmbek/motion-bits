const code = `"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type PerLetterBlurProps = {
  children?: ReactNode;
};

export default function PerLetterBlur({
  children = "Per Letter Animation",
}: PerLetterBlurProps) {
  const text =
    typeof children === "string" ? children : "Per Letter Animation";
  const characters = Array.from(text);
  return (
    <motion.div
      aria-label={text}
      role="text"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.026,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        letterSpacing: "-0.02em",
      }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: {
              opacity: 0,
              filter: "blur(10px)",
              y: 9,
              scale: 0.96,
            },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              scale: 1,
              transition: {
                duration: 0.68,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
          aria-hidden="true"
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}`;

export default code;
