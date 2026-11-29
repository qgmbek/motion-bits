const code = `"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./PhysicsModal.css";

type PhysicsModalProps = {
  title?: string;
  triggerLabel?: string;
  children?: ReactNode;
};

export default function PhysicsModal({
  title,
  triggerLabel = "Open dialog",
  children,
}: PhysicsModalProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    return () => {
      triggerRef.current?.focus();
    };
  }, [open]);

  const closeModal = () => setOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="physics-modal-root">
      <button
        ref={triggerRef}
        className="physics-modal-trigger"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {triggerLabel}
        <span aria-hidden="true">↗</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="physics-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <motion.section
              ref={dialogRef}
              className="physics-modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={title ? undefined : "Dialog"}
              aria-labelledby={title ? \`\${id}-title\` : undefined}
              aria-describedby={children ? \`\${id}-description\` : undefined}
              onKeyDown={handleKeyDown}
              initial={{ y: 24, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 14, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="physics-modal-header">
                {title && <h2 id={\`\${id}-title\`}>{title}</h2>}
                <button
                  ref={closeRef}
                  className="physics-modal-close"
                  type="button"
                  aria-label="Close dialog"
                  onClick={closeModal}
                >
                  ×
                </button>
              </div>

              <div id={\`\${id}-description\`} className="physics-modal-content">
                {children}
              </div>

            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
`;

export default code;

export const css = `.physics-modal-trigger {
  display: inline-flex;
  min-height: 2.9rem;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 999px;
  background: #242631;
  color: #f4f3ee;
  cursor: pointer;
  font: 650 0.875rem/1 var(--font-manrope, Inter), sans-serif;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.physics-modal-trigger:hover {
  border-color: rgb(172 162 255 / 65%);
  background: #353342;
}

.physics-modal-trigger:focus-visible,
.physics-modal-close:focus-visible {
  outline: 2px solid #b7aaff;
  outline-offset: 3px;
}

.physics-modal-root {
  position: absolute;
  z-index: 1;
  inset: 0;
  display: grid;
  min-width: 0;
  min-height: 0;
  max-width: 100%;
  max-height: 100%;
  place-items: center;
  overflow: hidden;
  pointer-events: none;
  container-type: size;
}

.physics-modal-trigger,
.physics-modal-backdrop { pointer-events: auto; }

.physics-modal-backdrop {
  position: absolute;
  z-index: 1000;
  inset: 0;
  box-sizing: border-box;
  max-width: 100%;
  max-height: 100%;
  display: grid;
  place-items: center;
  overflow: auto;
  padding: clamp(0.5rem, 2cqw, 1rem);
  background: rgb(6 7 11 / 72%);
  backdrop-filter: blur(8px);
}

.physics-modal-dialog {
  box-sizing: border-box;
  width: min(100%, 34rem);
  max-width: 100%;
  max-height: calc(100% - 1rem);
  min-width: 0;
  overflow: auto;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 1.35rem;
  background:
    radial-gradient(ellipse at 100% 0%, rgb(120 102 220 / 13%), transparent 42%),
    #171920;
  box-shadow: 0 2rem 7rem rgb(0 0 0 / 60%);
  color: #f2f1ec;
  text-align: left;
}

.physics-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  padding: clamp(0.75rem, 4cqw, 1.5rem);
  border-bottom: 1px solid rgb(255 255 255 / 9%);
}

.physics-modal-header h2 {
  margin: 0;
  color: #f3f2ed;
  font: 650 clamp(1.35rem, 6cqw, 2rem)/1.1 var(--font-manrope, Inter), sans-serif;
  letter-spacing: -0.055em;
}

.physics-modal-close {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 50%;
  background: rgb(255 255 255 / 4%);
  color: #d4d2df;
  cursor: pointer;
  font: 400 1.4rem/1 var(--font-manrope, Inter), sans-serif;
}

.physics-modal-content {
  display: grid;
  gap: 1.25rem;
  padding: clamp(0.75rem, 4cqw, 1.5rem);
  color: #b9bbc5;
  font: 450 0.95rem/1.65 var(--font-manrope, Inter), sans-serif;
}

.physics-modal-content > :first-child { margin-top: 0; }
.physics-modal-content > :last-child { margin-bottom: 0; }

@media (prefers-reduced-motion: reduce) {
  .physics-modal-trigger { transition: none; }
}
`;
