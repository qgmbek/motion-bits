"use client";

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
                id={`${id}-tab-${index}`}
                className={`sliding-indicator-tab${item.label ? "" : " is-blank"}`}
                type="button"
                role="tab"
                aria-label={item.label || `Tab ${index + 1}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {selected && (
                  <motion.span
                    className="sliding-indicator-active"
                    layoutId={`${id}-active-indicator`}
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
          id={`${id}-panel`}
          className="sliding-indicator-panel"
          role="tabpanel"
          aria-labelledby={`${id}-tab-${selectedIndex}`}
          tabIndex={0}
        >
          {activeItem.content}
        </div>
      )}
    </section>
  );
}
