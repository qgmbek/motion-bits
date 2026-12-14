const code = `/* eslint-disable prefer-const */
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type BackspaceMode = "none" | "word" | "full" | "smart";

type TypewriterProps = {
  array?: string[];
};

const PHRASES = [
  "Everyone has one - make yours nice.",
  "Everyone has one - make yours beautiful.",
  "Everyone has one - make yours unforgettable.",
];

export default function Typewriter({ array }: TypewriterProps) {
  const suppliedPhrases = array?.filter((phrase) => phrase.trim().length > 0) ?? PHRASES;
  const phrases = suppliedPhrases.length ? suppliedPhrases : PHRASES;
  const reducedMotion = useReducedMotion();

  const [display, setDisplay] = useState("");
  const [cursor, setCursor] = useState(true);
  const phraseIndex = useRef(0);
  const prevWords = useRef<string[]>([]);

  const [backspaceMode] = useState<BackspaceMode>("smart");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  /* Cursor blink */
  useEffect(() => {
    if (reducedMotion) {
      setCursor(false);
      return;
    }
    const blink = setInterval(() => setCursor((c) => !c), 500);
    return () => clearInterval(blink);
  }, [reducedMotion]);

  /* Detect when element is in viewport */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  /* Typing effect */
  useEffect(() => {
    if (reducedMotion) {
      setDisplay(phrases[0]);
      return;
    }
    if (!inView) return;

    let cancelled = false;

    const type = async () => {
      phraseIndex.current = phraseIndex.current % phrases.length;
      const phrase = phrases[phraseIndex.current];
      const words = phrase.trim().split(/\\s+/u);
      const phraseCharacters = Array.from(phrase);

      let current: string | number = prevWords.current.join(" ");

      if (backspaceMode === "smart") {
        let i = 0;
        while (i < words.length && i < prevWords.current.length && words[i] === prevWords.current[i]) i++;

        const unchanged = words.slice(0, i).join(" ");
        const changed = Array.from(prevWords.current.slice(i).join(" "));

        for (let j = changed.length; j >= 0; j--) {
          if (cancelled) return;
          setDisplay(unchanged + (unchanged ? " " : "") + changed.slice(0, j).join(""));
          await wait(random(20, 40));
        }

        current = Array.from(unchanged).length;
      }

      for (let i = typeof current === "number" ? current : current.length; i < phraseCharacters.length; i++) {
        if (cancelled) return;
        const char = phraseCharacters[i];
        setDisplay(phraseCharacters.slice(0, i + 1).join(""));

        if (",.—!".includes(char)) {
          await wait(350);
        } else {
          await wait(random(35, 90));
        }
      }

      prevWords.current = words;

      await wait(1400);

      if (cancelled) return;
      phraseIndex.current = (phraseIndex.current + 1) % phrases.length;
      type();
    };

    const timeout = window.setTimeout(type, 450);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [inView, phrases, reducedMotion]);

  return (
    <motion.div
      ref={ref}
      aria-label={reducedMotion ? phrases[0] : display || phrases[0]}
      role="text"
      initial={reducedMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        // fontSize: "26px",
        fontWeight: 400,
        letterSpacing: "-0.02em",
        fontFamily: "ui-sans-serif, system-ui",
      }}
    >
      {display}
      <span aria-hidden="true" style={{ opacity: cursor ? 1 : 0 }}>|</span>
    </motion.div>
  );
}

function wait(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min)) + min;
}`;

export default code;
