const code = `"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type Particle = { id: number; angle: number; dist: number };

export default function ParticleBurstButton() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!particles.length) return;
    const timeout = window.setTimeout(() => setParticles([]), 700);
    return () => window.clearTimeout(timeout);
  }, [particles]);

  const burst = useCallback(() => {
    if (reducedMotion) return;
    const batch = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      angle: (360 / 12) * i + Math.random() * 20,
      dist: 40 + Math.random() * 30,
    }));
    setParticles((prev) => [...prev, ...batch]);
  }, [reducedMotion]);

  return (
    <div
      style={{
        height: "100%",
        minHeight: 280,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.button
        type="button"
        onClick={burst}
        whileHover={reducedMotion ? undefined : { scale: 1.02 }}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        style={{
          position: "relative",
          padding: "16px 40px",
          borderRadius: 8,
          border: "none",
          background: "linear-gradient(135deg, #6558c7, #a957b5)",
          boxShadow: "0 8px 24px rgba(101, 88, 199, 0.22)",
          color: "#fff",
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.06em",
          cursor: "pointer",
          overflow: "visible",
        }}
      >
        Burst On Click
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              aria-hidden="true"
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos((p.angle * Math.PI) / 180) * p.dist,
                y: Math.sin((p.angle * Math.PI) / 180) * p.dist,
                opacity: 0,
                scale: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#b8f2d8",
                pointerEvents: "none",
              }}
            />
          ))}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}`;

export default code;
