"use client";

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
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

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
