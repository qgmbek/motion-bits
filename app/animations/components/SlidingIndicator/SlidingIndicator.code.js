const code = `"use client";

import { motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./SlidingIndicator.css";

export type SlidingTab = {
  label?: string;
  content?: ReactNode;
};

type SlidingIndicatorProps = {
  items?: SlidingTab[];
};

const blankTabs: SlidingTab[] = [{}, {}, {}];

export default function SlidingIndicator({ items = blankTabs }: SlidingIndicatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const id = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const activeItem = items[selectedIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="sliding-indicator" aria-label="Sliding tabs">
      {items.length > 0 && (
        <div className="sliding-indicator-tabs" role="tablist" aria-label="Tabs">
          {items.map((item, index) => {
            const selected = index === selectedIndex;
            return (
              <button
                key={item.label ?? index}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={\`\${id}-tab-\${index}\`}
                className={\`sliding-indicator-tab\${item.label ? "" : " is-blank"}\`}
                type="button"
                role="tab"
                aria-label={item.label || \`Tab \${index + 1}\`}
                aria-selected={selected}
                aria-controls={\`\${id}-panel\`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {selected && (
                  <motion.span
                    className="sliding-indicator-active"
                    layoutId={\`\${id}-active-indicator\`}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                {item.label && <span className="sliding-indicator-label">{item.label}</span>}
              </button>
            );
          })}
        </div>
      )}

      {activeItem && (
        <div
          id={\`\${id}-panel\`}
          className="sliding-indicator-panel"
          role="tabpanel"
          aria-labelledby={\`\${id}-tab-\${selectedIndex}\`}
          tabIndex={0}
        >
          {activeItem.content}
        </div>
      )}
    </section>
  );
}
`;

export default code;

export const css = `.sliding-indicator {
  width: min(100%, 31rem);
  max-height: 100%;
  overflow: auto;
  padding: 1rem;
  border: 1px solid rgb(255 255 255 / 10%);
  border-radius: 1.15rem;
  background: linear-gradient(145deg, #1d2028, #14161c 76%);
  box-shadow: 0 1.25rem 3rem -2rem rgb(0 0 0 / 80%);
  color: #f1f0eb;
  text-align: left;
}

.sliding-indicator-tabs {
  display: flex;
  width: fit-content;
  max-width: 100%;
  gap: 0.2rem;
  padding: 0.25rem;
  overflow-x: auto;
  border: 1px solid rgb(255 255 255 / 8%);
  border-radius: 0.8rem;
  background: #111218;
  scrollbar-width: thin;
}

.sliding-indicator-tab {
  position: relative;
  min-height: 2.5rem;
  flex: 0 0 auto;
  padding: 0.6rem 0.9rem;
  border: 0;
  border-radius: 0.55rem;
  background: transparent;
  color: #a5a6b1;
  cursor: pointer;
  font: 650 0.82rem/1 var(--font-manrope, Inter), sans-serif;
  transition: color 180ms ease;
}

.sliding-indicator-tab.is-blank {
  width: 3.25rem;
  padding-inline: 0.25rem;
  border: 1px solid rgb(255 255 255 / 18%);
  background: linear-gradient(145deg, #2a2c35, #1d1f26);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 8%), 0 1px 2px rgb(0 0 0 / 22%);
}

.sliding-indicator-tab:hover { color: #eceaf5; }

.sliding-indicator-tab.is-blank:hover:not([aria-selected="true"]) {
  border-color: rgb(255 255 255 / 30%);
  background: linear-gradient(145deg, #343641, #24262e);
}

.sliding-indicator-tab:focus-visible,
.sliding-indicator-panel:focus-visible {
  outline: 2px solid #b7aaff;
  outline-offset: 3px;
}

.sliding-indicator-active {
  position: absolute;
  z-index: 0;
  inset: 0;
  border: 1px solid rgb(173 163 255 / 24%);
  border-radius: inherit;
  background: linear-gradient(135deg, rgb(132 116 255 / 21%), rgb(132 116 255 / 9%));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 5%);
}

.sliding-indicator-label { position: relative; z-index: 1; }

.sliding-indicator-panel {
  min-height: 6.25rem;
  margin-top: 0.85rem;
  padding: 1rem;
  border: 1px solid rgb(255 255 255 / 7%);
  border-radius: 0.8rem;
  background: rgb(255 255 255 / 2%);
}

.sliding-indicator-panel-eyebrow {
  margin: 0 0 0.6rem;
  color: #a9a2ff;
  font: 700 0.62rem/1.2 var(--font-manrope, Inter), sans-serif;
  letter-spacing: 0.13em;
}

.sliding-indicator-panel-content {
  max-width: 24rem;
  margin: 0;
  color: #d0d0d7;
  font: 450 0.9rem/1.55 var(--font-manrope, Inter), sans-serif;
}

@media (prefers-reduced-motion: reduce) {
  .sliding-indicator-tab { transition: none; }
}
`;
