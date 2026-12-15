const code = `"use client";

import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type MagneticLettersProps = {
  children?: ReactNode;
};

export default function MagneticLetters({
  children = "Magnetic Letters",
}: MagneticLettersProps) {
  const text = typeof children === "string" ? children : "Magnetic Letters";
  const characters = Array.from(text);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      aria-label={text}
      role="text"
      data-demo-action-hint="Move your pointer across the letters"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ display: "inline-flex", letterSpacing: "-0.02em", cursor: "default" }}
    >
      {characters.map((char, i) => (
        <MagneticChar key={i} char={char} mouseX={mouseX} mouseY={mouseY} index={i} />
      ))}
    </div>
  );
}

function MagneticChar({
  char,
  mouseX,
  mouseY,
  index,
}: {
  char: string;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  index: number;
}) {
  const springConfig = { stiffness: 180, damping: 22, mass: 0.18 };
  const x = useSpring(useTransform(mouseX, (v) => v * (0.035 + (index % 5) * 0.012)), springConfig);
  const y = useSpring(useTransform(mouseY, (v) => v * (0.035 + (index % 3) * 0.012)), springConfig);

  return (
    <motion.span
      aria-hidden="true"
      style={{ x, y, display: "inline-block", whiteSpace: "pre" }}
      whileHover={{ scale: 1.12, color: "#c4b5fd" }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
    >
      {char === " " ? "\\u00A0" : char}
    </motion.span>
  );
}`;

export default code;
