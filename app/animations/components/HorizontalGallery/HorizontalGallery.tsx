"use client";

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
        {title && <h2 id={`${id}-title`}>{title}</h2>}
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
        aria-label={title ? `${title} items` : "Gallery items"}
        tabIndex={0}
        onScroll={syncActiveIndex}
      >
        <div className="horizontal-gallery-track">
          {items.map((item, index) => (
            <article
              className={`horizontal-gallery-card${item.image ? " has-image" : ""}`}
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
