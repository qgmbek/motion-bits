"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import "./FullscreenMenu.css";

export type FullscreenMenuItem = {
  label: string;
  href: string;
};

type FullscreenMenuProps = {
  brand?: string;
  items?: FullscreenMenuItem[];
};

export default function FullscreenMenu({
  brand,
  items = [],
}: FullscreenMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    return () => {
      triggerRef.current?.focus();
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = overlayRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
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
    <div className="fullscreen-menu-root">
      <button
        ref={triggerRef}
        className="fullscreen-menu-trigger"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <span>Open menu</span>
        <span aria-hidden="true">↗</span>
      </button>

      <div
        ref={overlayRef}
        id={id}
        className={`fullscreen-menu-overlay${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal={open || undefined}
        aria-label={brand ? `${brand} menu` : "Fullscreen menu"}
        aria-hidden={!open}
        inert={!open}
        onKeyDown={handleKeyDown}
      >
        <div className="fullscreen-menu-topbar">
          <span className="fullscreen-menu-brand">{brand}</span>
          <button
            ref={closeRef}
            className="fullscreen-menu-close"
            type="button"
            onClick={closeMenu}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="fullscreen-menu-links" aria-label={brand ? `${brand} pages` : "Menu links"}>
          {items.map((item, index) => (
            <a key={`${item.href}-${item.label}`} href={item.href} onClick={closeMenu}>
              <span className="fullscreen-menu-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
              <span className="fullscreen-menu-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
