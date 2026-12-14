const code = `"use client";

import { ReactNode, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

const CYBER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

type CyberDecodeProps = {
  children?: ReactNode;
  speed?: number;
};

export default function CyberDecode({
  children = "Cyber Decode",
  speed = 50,
}: CyberDecodeProps) {
  const text = typeof children === "string" ? children : "Cyber Decode";
  const characters = Array.from(text);
  const reducedMotion = useReducedMotion();
  const [decodedText, setDecodedText] = useState<string[]>(characters);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setDecodedText(characters);
      setIsComplete(true);
      return;
    }

    setDecodedText(characters.map((char) => (char === " " ? " " : "")));
    setIsComplete(false);
    let currentIndex = 0;
    let iterationCount = 0;
    let iterations = 0;
    const interval = window.setInterval(() => {
      if (currentIndex >= characters.length) {
        window.clearInterval(interval);
        setIsComplete(true);
        return;
      }

      if (characters[currentIndex] === " ") {
        currentIndex++;
        return;
      }
      if (iterations === 0) iterations = 5 + Math.floor(Math.random() * 5);
      const locked = iterationCount >= iterations - 1;
      setDecodedText((prev) => prev.map((char, index) => index !== currentIndex
        ? char
        : locked ? characters[index] : CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)]));
      iterationCount++;
      if (iterationCount >= iterations) {
        currentIndex++;
        iterationCount = 0;
        iterations = 0;
      }
    }, Math.max(24, speed));

    return () => window.clearInterval(interval);
  }, [characters.join(""), reducedMotion, speed]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        letterSpacing: "-0.02em",
        fontFamily: "monospace",
        color: "#00ff00",
        textShadow: "0 0 10px rgba(0, 255, 0, 0.5)",
      }}
    >
      <span aria-label={text} role="text">
      {decodedText.map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
          animate={{
            opacity: isComplete && char === characters[i] ? [1, 0.7, 1] : 1,
          }}
          transition={{
            duration: 2,
            repeat: reducedMotion || !isComplete ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          {char === " " ? "\\u00A0" : char}
        </motion.span>
      ))}
      </span>
    </motion.div>
  );
}`;

export default code;
