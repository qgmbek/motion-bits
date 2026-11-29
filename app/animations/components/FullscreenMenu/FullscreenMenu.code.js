const code = `"use client";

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
        className={\`fullscreen-menu-overlay\${open ? " is-open" : ""}\`}
        role="dialog"
        aria-modal={open || undefined}
        aria-label={brand ? \`\${brand} menu\` : "Fullscreen menu"}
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

        <nav className="fullscreen-menu-links" aria-label={brand ? \`\${brand} pages\` : "Menu links"}>
          {items.map((item, index) => (
            <a key={\`\${item.href}-\${item.label}\`} href={item.href} onClick={closeMenu}>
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
`;

export default code;

export const css = `.fullscreen-menu-trigger,
.fullscreen-menu-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  min-height: 2.9rem;
  padding: 0.65rem 1rem;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 999px;
  background: #1b1d24;
  color: #f4f3ee;
  cursor: pointer;
  font: 650 0.875rem/1 var(--font-manrope, Inter), sans-serif;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.fullscreen-menu-trigger:hover,
.fullscreen-menu-close:hover {
  border-color: rgb(185 173 255 / 55%);
  background: #292933;
}

.fullscreen-menu-trigger:focus-visible,
.fullscreen-menu-close:focus-visible,
.fullscreen-menu-links a:focus-visible {
  outline: 2px solid #aaa0ff;
  outline-offset: 4px;
}

.fullscreen-menu-root {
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

.fullscreen-menu-trigger,
.fullscreen-menu-overlay { pointer-events: auto; }

.fullscreen-menu-overlay {
  position: absolute;
  z-index: 1000;
  inset: 0;
  box-sizing: border-box;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: auto;
  padding: clamp(0.65rem, 4cqw, 1.75rem);
  background:
    radial-gradient(ellipse at 88% 20%, rgb(104 94 200 / 17%), transparent 40%),
    #101116;
  color: #f4f3ee;
  opacity: 0;
  transform: translateY(-1.5rem);
  visibility: hidden;
  transition:
    opacity 320ms ease,
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0s linear 420ms;
}

.fullscreen-menu-overlay.is-open {
  opacity: 1;
  transform: translateY(0);
  visibility: visible;
  transition-delay: 0s;
}

.fullscreen-menu-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.fullscreen-menu-brand {
  color: #c5c3d4;
  font: 750 0.75rem/1 var(--font-manrope, Inter), sans-serif;
  letter-spacing: 0.16em;
}

.fullscreen-menu-close {
  min-height: 2.6rem;
  padding-inline: 0.9rem;
  background: rgb(255 255 255 / 4%);
}

.fullscreen-menu-close span {
  color: #b8acff;
  font-size: 1.2rem;
  font-weight: 400;
}

.fullscreen-menu-links {
  display: grid;
  border-top: 1px solid rgb(255 255 255 / 12%);
}

.fullscreen-menu-links a {
  display: grid;
  min-height: 4.25rem;
  grid-template-columns: 2.5rem 1fr auto;
  align-items: center;
  gap: 0.8rem;
  border-bottom: 1px solid rgb(255 255 255 / 12%);
  color: #e7e5ef;
  font: 550 clamp(1rem, 2.4cqw, 1.75rem)/1.2 var(--font-manrope, Inter), sans-serif;
  letter-spacing: -0.04em;
  text-decoration: none;
  transition: color 180ms ease, padding 220ms ease;
}

.fullscreen-menu-links a:hover {
  padding-inline: 0.35rem;
  color: #b7acff;
}

.fullscreen-menu-index {
  color: #85899b;
  font: 650 0.65rem/1 var(--font-manrope, Inter), sans-serif;
  letter-spacing: 0.1em;
}

.fullscreen-menu-arrow {
  color: #a79bff;
  font-size: 1.1rem;
}

@media (max-width: 42rem) {
  .fullscreen-menu-links a { min-height: 3.6rem; }
}

@media (prefers-reduced-motion: reduce) {
  .fullscreen-menu-trigger,
  .fullscreen-menu-close,
  .fullscreen-menu-overlay,
  .fullscreen-menu-links a { transition: none; }
}
`;
