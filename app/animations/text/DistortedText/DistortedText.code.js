const code = `"use client";

import { motion, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { ReactNode, useId, useRef } from "react";

type DistortedTextProps = {
  children?: ReactNode;
};

export default function DistortedText({
  children = "Distorted Text",
}: DistortedTextProps) {
  const text = typeof children === "string" ? children : "Distorted Text";
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();
  const filterId = \`distortion-\${useId().replace(/:/g, "")}\`;

  useAnimationFrame((t) => {
    if (!isInView || reducedMotion || !turbulenceRef.current) return;
    const wave = 0.0075 + Math.sin(t / 2400) * 0.0015;
    turbulenceRef.current.setAttribute("baseFrequency", \`\${wave} 0.01\`);
  });

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <filter id={filterId}>
          <feTurbulence
            ref={turbulenceRef}
            type="turbulence"
            baseFrequency="0.008 0.01"
            numOctaves={2}
            result="turbulence"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbulence"
            scale={12}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <motion.h1
        aria-label={text}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          fontWeight: 700,
          letterSpacing: "-0.04em",
          filter: reducedMotion ? "none" : \`url(#\${filterId})\`,
        }}
      >
        {text}
      </motion.h1>
    </div>
  );
}`;

export default code;
