const code = `"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type TextSlideProps = {
  children?: ReactNode;
};

export default function TextSlide({
  children = "Text Slide",
}: TextSlideProps) {
  const text = typeof children === "string" ? children : "Text Slide";
  const characters = Array.from(text);

  return (
    <motion.div
      aria-label={text}
      role="text"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.032,
          },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      style={{
        letterSpacing: "-0.02em",
        display: "inline-block",
      }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: {
              x: -28,
              y: 8,
              filter: "blur(4px)",
              opacity: 0,
            },
            show: {
              x: 0,
              y: 0,
              filter: "blur(0px)",
              opacity: 1,
              transition: {
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
          aria-hidden="true"
        >
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
}`;

export default code;
