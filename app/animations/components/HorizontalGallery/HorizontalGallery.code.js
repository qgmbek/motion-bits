const code = `"use client";

import { useEffect, useId, useRef, useState } from "react";
import "./HorizontalGallery.css";

export type GalleryItem = {
  image?: string;
  imageAlt?: string;
  category?: string;
  title?: string;
  description?: string;
};

type HorizontalGalleryProps = {
  title?: string;
  items?: GalleryItem[];
};

const exampleItems: GalleryItem[] = [
  {
    image: "https://images.unsplash.com/photo-1749984739767-afd0cb96c3cb?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Sculptural concrete staircase inside a museum",
  },
  {
    image: "https://images.unsplash.com/photo-1753810171625-00b77a14c7c9?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Sunlight passing through a forest on a mountain",
  },
  {
    image: "https://images.unsplash.com/photo-1742299640469-9479f1eec503?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Misty green tea fields in the mountains",
  },
];

export default function HorizontalGallery({
  title,
  items = exampleItems,
}: HorizontalGalleryProps) {
  const galleryRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const id = useId();

  const syncActiveIndex = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const viewportLeft = viewport.getBoundingClientRect().left + viewport.clientLeft;
    const cards = Array.from(viewport.querySelectorAll<HTMLElement>("[data-gallery-card]"));
    if (!cards.length) return;

    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - viewportLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveIndex(nearestIndex);
  };

  const moveTo = (index: number) => {
    const viewport = viewportRef.current;
    if (!viewport || !items.length) return;

    const nextIndex = Math.max(0, Math.min(index, items.length - 1));
    const card = viewport.querySelectorAll<HTMLElement>("[data-gallery-card]")[nextIndex];
    if (!card) return;

    const viewportLeft = viewport.getBoundingClientRect().left + viewport.clientLeft;
    const left = viewport.scrollLeft + card.getBoundingClientRect().left - viewportLeft;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const gallery = galleryRef.current;
    const viewport = viewportRef.current;
    if (!gallery || !viewport) return;

    const handleWheel = (event: WheelEvent) => {
      const bounds = gallery.getBoundingClientRect();
      const pointerIsOverGallery =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
      if (!pointerIsOverGallery || viewport.scrollWidth <= viewport.clientWidth) return;

      const rawDelta = Math.abs(event.deltaY) > Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;
      if (!rawDelta) return;

      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? viewport.clientWidth
          : 1;

      event.preventDefault();
      viewport.scrollLeft += rawDelta * unit;
    };

    window.addEventListener("wheel", handleWheel, { capture: true, passive: false });
    return () => window.removeEventListener("wheel", handleWheel, true);
  }, []);

  return (
    <section
      ref={galleryRef}
      className="horizontal-gallery"
      aria-label={title || "Horizontal gallery"}
    >
      <header className="horizontal-gallery-header">
        {title && <h2 id={\`\${id}-title\`}>{title}</h2>}
        <div className="horizontal-gallery-controls" role="group" aria-label="Gallery controls">
          <span className="horizontal-gallery-count" aria-live="polite">
            {items.length ? String(activeIndex + 1).padStart(2, "0") : "00"} <span>/</span> {String(items.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Previous item"
            onClick={() => moveTo(activeIndex - 1)}
            disabled={activeIndex === 0}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next item"
            onClick={() => moveTo(activeIndex + 1)}
            disabled={activeIndex >= items.length - 1}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </header>

      <div
        ref={viewportRef}
        className="horizontal-gallery-viewport"
        role="region"
        aria-label={title ? \`\${title} items\` : "Gallery items"}
        tabIndex={0}
        onScroll={syncActiveIndex}
      >
        <div className="horizontal-gallery-track">
          {items.map((item, index) => (
            <article
              className={\`horizontal-gallery-card\${item.image ? " has-image" : ""}\`}
              data-gallery-card
              key={index}
            >
              {item.image && (
                <img
                  className="horizontal-gallery-card-image"
                  src={item.image}
                  alt={item.imageAlt ?? ""}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              )}
              {item.category && (
                <div className="horizontal-gallery-card-top">
                  <span>{item.category}</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              {(item.title || item.description) && (
                <div className="horizontal-gallery-card-copy">
                  {item.title && <h3>{item.title}</h3>}
                  {item.description && <p>{item.description}</p>}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
`;

export default code;

export const css = `.horizontal-gallery {
  container-type: inline-size;
  display: grid;
  width: min(100%, 62rem);
  max-width: 100%;
  height: min(100%, 28rem);
  min-width: 0;
  min-height: 0;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 0.85rem;
  color: #f4f2ee;
  text-align: left;
}

.horizontal-gallery-header,
.horizontal-gallery-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.horizontal-gallery-header h2 {
  margin: 0;
  color: #f4f2ee;
  font: 650 clamp(1.2rem, 4.4cqw, 1.7rem)/1.12 var(--font-manrope, Inter), sans-serif;
  letter-spacing: -0.055em;
}

.horizontal-gallery-controls { flex: 0 0 auto; }

.horizontal-gallery-count {
  margin-right: 0.15rem;
  color: #e5e3ef;
  font: 700 0.65rem/1 var(--font-manrope, Inter), sans-serif;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.horizontal-gallery-count span { padding-inline: 0.25rem; color: #696c79; }

.horizontal-gallery-controls button {
  display: grid;
  width: 2.15rem;
  height: 2.15rem;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 50%;
  background: rgb(255 255 255 / 4%);
  color: #eceaf6;
  cursor: pointer;
  font: 500 1rem/1 var(--font-manrope, Inter), sans-serif;
  transition: background-color 180ms ease, border-color 180ms ease, opacity 180ms ease;
}

.horizontal-gallery-controls button:hover:not(:disabled) {
  border-color: rgb(180 166 255 / 55%);
  background: rgb(151 132 255 / 15%);
}

.horizontal-gallery-controls button:focus-visible,
.horizontal-gallery-viewport:focus-visible {
  outline: 2px solid #b7aaff;
  outline-offset: 3px;
}

.horizontal-gallery-controls button:disabled { cursor: default; opacity: 0.35; }

.horizontal-gallery-viewport {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  min-height: 0;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 0.15rem;
}

.horizontal-gallery-viewport::-webkit-scrollbar { display: none; }

.horizontal-gallery-track {
  display: flex;
  width: max-content;
  height: 100%;
  gap: 0.85rem;
  padding: 0.15rem 0.2rem 0.55rem;
}

.horizontal-gallery-card {
  --gallery-accent: #b7a1ff;
  --gallery-wash: rgb(133 110 255 / 14%);
  display: flex;
  position: relative;
  isolation: isolate;
  width: clamp(15rem, 60cqw, 26rem);
  min-height: 11.5rem;
  flex: 0 0 auto;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(1rem, 3.5cqw, 1.5rem);
  scroll-snap-align: start;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 1rem;
  background:
    radial-gradient(ellipse at 100% 0%, var(--gallery-wash), transparent 50%),
    linear-gradient(145deg, #1e202a, #14161c 78%);
}

.horizontal-gallery-card-image {
  position: absolute;
  z-index: -1;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.015);
  transition: transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1);
  user-select: none;
}

.horizontal-gallery-card.has-image::before {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: auto;
  aspect-ratio: auto;
  border: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgb(8 10 14 / 8%) 10%, rgb(8 10 14 / 12%) 44%, rgb(8 10 14 / 58%) 100%);
}

.horizontal-gallery-card.has-image::after { display: none; }

.horizontal-gallery-card.has-image:hover .horizontal-gallery-card-image {
  transform: scale(1.065);
}

.horizontal-gallery-card::before {
  position: absolute;
  z-index: 0;
  top: -24%;
  right: -8%;
  width: 72%;
  aspect-ratio: 1;
  border: 1px solid rgb(255 255 255 / 13%);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, var(--gallery-wash), transparent 68%);
  content: "";
  pointer-events: none;
}

.horizontal-gallery-card::after {
  position: absolute;
  z-index: 0;
  right: 1.5rem;
  bottom: 1.5rem;
  left: 1.5rem;
  height: 1px;
  background: linear-gradient(90deg, var(--gallery-accent), transparent 75%);
  opacity: 0.5;
  content: "";
  pointer-events: none;
}

.horizontal-gallery-card:nth-child(3n + 2) {
  --gallery-accent: #83d9d3;
  --gallery-wash: rgb(66 196 190 / 12%);
}

.horizontal-gallery-card:nth-child(3n + 3) {
  --gallery-accent: #f0b7a5;
  --gallery-wash: rgb(239 149 113 / 12%);
}

.horizontal-gallery-card-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  color: #9c9eaa;
  font: 700 0.58rem/1.2 var(--font-manrope, Inter), sans-serif;
  letter-spacing: 0.1em;
}

.horizontal-gallery-card-top span:first-child { color: var(--gallery-accent); }
.horizontal-gallery-card-top span:last-child { color: #858895; }

.horizontal-gallery-card-copy { position: relative; z-index: 1; max-width: 20rem; padding-block: 1.1rem; }

.horizontal-gallery-card-copy h3 {
  margin: 0;
  color: #f1f0eb;
  font: 650 clamp(1.35rem, 5.5cqw, 2rem)/1.04 var(--font-manrope, Inter), sans-serif;
  letter-spacing: -0.06em;
}

.horizontal-gallery-card-copy p {
  max-width: 19rem;
  margin: 0.65rem 0 0;
  color: #b0b1bb;
  font: 450 0.82rem/1.5 var(--font-manrope, Inter), sans-serif;
}

@media (max-width: 38rem) {
  .horizontal-gallery-header { align-items: flex-end; }
  .horizontal-gallery-controls { gap: 0.4rem; }
  .horizontal-gallery-count { font-size: 0.58rem; }
  .horizontal-gallery-controls button { width: 1.9rem; height: 1.9rem; }
  .horizontal-gallery-card { width: clamp(15rem, 76cqw, 22rem); }
}

@media (prefers-reduced-motion: reduce) {
  .horizontal-gallery-controls button { transition: none; }
  .horizontal-gallery-viewport { scroll-behavior: auto; }
  .horizontal-gallery-card-image { transition: none; }
}
`;
