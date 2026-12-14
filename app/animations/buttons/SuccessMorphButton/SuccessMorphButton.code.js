const code = `"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

type State = "idle" | "loading" | "success";

export default function SuccessMorphButton() {
  const [state, setState] = useState<State>("idle");
  const reducedMotion = useReducedMotion();

  const handleClick = () => {
    if (state !== "idle") return;
    setState("loading");
  };

  useEffect(() => {
    if (state !== "loading") return;
    const successTimer = window.setTimeout(() => setState("success"), reducedMotion ? 100 : 1000);
    const resetTimer = window.setTimeout(() => setState("idle"), reducedMotion ? 900 : 2500);
    return () => {
      window.clearTimeout(successTimer);
      window.clearTimeout(resetTimer);
    };
  }, [reducedMotion, state]);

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
        onClick={handleClick}
        disabled={state === "loading"}
        aria-label={state === "idle" ? "Submit" : state === "loading" ? "Submitting" : "Submitted"}
        aria-busy={state === "loading"}
        animate={{
          width: state === "success" ? 56 : 180,
          background: state === "success" ? "#267a5f" : "#6558c7",
        }}
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
        style={{
          height: 56,
          borderRadius: 999,
          border: "none",
          color: "#fff",
          fontSize: 15,
          fontWeight: 600,
          cursor: state === "loading" ? "wait" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {state === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Submit
            </motion.span>
          )}
          {state === "loading" && (
            <motion.span
              key="loading"
              aria-hidden="true"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{ rotate: { duration: 0.85, repeat: reducedMotion ? 0 : Infinity, ease: "linear" } }}
              style={{ display: "flex" }}
            >
              <Loader2 size={22} />
            </motion.span>
          )}
          {state === "success" && (
            <motion.span
              key="success"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: "flex" }}
            >
              <Check size={24} strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}`;

export default code;
