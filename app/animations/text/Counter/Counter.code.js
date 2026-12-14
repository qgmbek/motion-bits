const code = `"use client";

import { useRef, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

const AnimatedCounter = ({
  end,
  duration = 2,
}: {
  end: number;
  duration: number;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setCount(end);
      return;
    }
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const newCount = Math.round(easeOut * end);
      setCount(newCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isInView, end, duration, reducedMotion]);

  return (
    <div ref={ref} style={{ display: "inline-block" }}>
      {count.toLocaleString()}
    </div>
  );
};

type CounterProps = {
  value?: number;
  children?: ReactNode;
};

export default function Counter({ value = 100, children }: CounterProps) {
  const resolvedValue =
    typeof children === "number"
      ? children
      : typeof children === "string" && Number.isFinite(Number(children))
        ? Number(children)
        : value;
  return <AnimatedCounter end={resolvedValue} duration={2.2} />;
}`;

export default code;
