"use client";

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
              aria-labelledby={title ? `${id}-title` : undefined}
              aria-describedby={children ? `${id}-description` : undefined}
              onKeyDown={handleKeyDown}
              initial={{ y: 24, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 14, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="physics-modal-header">
                {title && <h2 id={`${id}-title`}>{title}</h2>}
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

              <div id={`${id}-description`} className="physics-modal-content">
                {children}
              </div>

            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
