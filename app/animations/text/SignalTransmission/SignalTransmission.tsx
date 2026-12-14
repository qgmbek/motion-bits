"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children?: string };

export default function SignalTransmission({ children = "Signal Transmission" }: Props) {
  const reducedMotion = useReducedMotion();
  const characters = Array.from(children);
  return (
    <div aria-label={children} role="text" style={{ display: "inline-block" }}>
      {characters.map((char, i) => (
        <motion.span key={i} style={{ display: "inline-block" }}
          aria-hidden="true"
          initial={reducedMotion ? false : { opacity: .5, filter: "blur(1.5px)" }}
          whileInView={reducedMotion ? undefined : { opacity: [0.5, 1, .75], filter: ["blur(1.5px)", "blur(0px)", "blur(0.5px)"] }}
          viewport={{ once: true }}
          transition={{ delay: i * .045, duration: .7, ease: [0.22, 1, .36, 1] }}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}
