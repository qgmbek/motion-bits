const code = `"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";
import "./ExpandableCard.css";

type ExpandableCardProps = {
  title?: string;
  summary?: string;
  children?: ReactNode;
};

export default function ExpandableCard({
  title,
  summary,
  children,
}: ExpandableCardProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerId = \`\${id}-trigger\`;
  const panelId = \`\${id}-panel\`;

  return (
    <article className="expandable-card">
      <button
        id={triggerId}
        className="expandable-card-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={title || summary || (open ? "Collapse card" : "Expand card")}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="expandable-card-copy">
          {title && <span className="expandable-card-title">{title}</span>}
          {summary && <span className="expandable-card-summary">{summary}</span>}
        </span>
        <span className="expandable-card-toggle" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="expandable-card-panel"
            role="region"
            aria-labelledby={triggerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="expandable-card-details">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
`;

export default code;

export const css = `.expandable-card {
  width: min(100%, 29rem);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 1.1rem;
  background: linear-gradient(145deg, #1d2028, #14161c 72%);
  box-shadow: 0 1.5rem 4rem -2.5rem rgb(0 0 0 / 75%);
  color: #f3f1eb;
  text-align: left;
}

.expandable-card-trigger {
  display: flex;
  width: 100%;
  min-height: 10rem;
  flex: 0 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: clamp(1.25rem, 4cqw, 1.75rem);
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-align: left;
}

.expandable-card-trigger:focus-visible {
  outline: 2px solid #b3a6ff;
  outline-offset: 3px;
}

.expandable-card-copy {
  display: grid;
  gap: 0.45rem;
}

.expandable-card-title {
  color: #f5f4f0;
  font: 650 clamp(1.2rem, 5cqw, 1.55rem)/1.15 var(--font-manrope, Inter), sans-serif;
  letter-spacing: -0.045em;
}

.expandable-card-summary {
  color: #a7a9b3;
  font: 450 0.88rem/1.5 var(--font-manrope, Inter), sans-serif;
}

.expandable-card-toggle {
  display: grid;
  width: 2.35rem;
  height: 2.35rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 50%;
  background: rgb(255 255 255 / 4%);
  color: #c6c1ff;
  font: 400 1.4rem/1 var(--font-manrope, Inter), sans-serif;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.expandable-card-trigger:hover .expandable-card-toggle {
  border-color: rgb(179 166 255 / 55%);
  background: rgb(179 166 255 / 10%);
}

.expandable-card-panel {
  min-height: 0;
  flex: 1 1 auto;
  overflow: auto;
  border-top: 1px solid rgb(255 255 255 / 9%);
}

.expandable-card-details {
  display: grid;
  gap: 1rem;
  min-height: 4rem;
  padding: 1.2rem clamp(1.25rem, 4cqw, 1.75rem) 1.5rem;
  color: #c4c5cc;
  font: 450 0.9rem/1.6 var(--font-manrope, Inter), sans-serif;
}

.expandable-card-details > p { margin: 0; }

@media (prefers-reduced-motion: reduce) {
  .expandable-card-toggle { transition: none; }
}
`;
