"use client";

import { useState, type PointerEvent } from "react";
import "./HoverImageSwitchCard.css";

export type ImageView = {
  src: string;
  alt: string;
  label?: string;
};

type HoverImageSwitchCardProps = {
  title?: string;
  category?: string;
  description?: string;
  images?: [ImageView, ImageView];
};

const exampleImages: [ImageView, ImageView] = [
  {
    src: "https://images.unsplash.com/photo-1753810171625-00b77a14c7c9?auto=format&fit=crop&w=1600&q=85",
    alt: "Sunlight passing through a forest on a mountain",
  },
  {
    src: "https://images.unsplash.com/photo-1742299640469-9479f1eec503?auto=format&fit=crop&w=1600&q=85",
    alt: "Misty green tea fields in the mountains",
  },
];

export default function HoverImageSwitchCard({
  title,
  category,
  description,
  images = exampleImages,
}: HoverImageSwitchCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedView, setSelectedView] = useState<number | null>(null);
  const activeView = selectedView ?? (isHovered ? 1 : 0);

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(true);
      setSelectedView(null);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(false);
      setSelectedView(null);
    }
  };

  const toggleView = () => {
    setSelectedView(activeView === 0 ? 1 : 0);
  };

  return (
    <article
      className="hover-image-switch-card"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hover-image-switch-media">
        {images
          ? images.map((image, index) => (
              <img
                key={image.src}
                className={`hover-image-switch-image${activeView === index ? " is-visible" : ""}`}
                src={image.src}
                alt={activeView === index ? image.alt : ""}
                aria-hidden={activeView !== index}
                draggable={false}
              />
            ))
          : [0, 1].map((view) => (
              <div
                key={view}
                className={`hover-image-switch-scene hover-image-switch-scene-${view + 1}${activeView === view ? " is-visible" : ""}`}
                aria-hidden="true"
              />
            ))}
      </div>
      <div className="hover-image-switch-shade" aria-hidden="true" />

      <div className="hover-image-switch-content">
        {(category || title || description) && (
          <div className="hover-image-switch-heading">
            {category && <p>{category}</p>}
            {title && <h2>{title}</h2>}
            {description && <span>{description}</span>}
          </div>
        )}
        <div className="hover-image-switch-footer">
          <span className="hover-image-switch-view">{images?.[activeView]?.label}</span>
          <button
            type="button"
            aria-pressed={activeView === 1}
            aria-label={activeView === 0 ? "Show alternate image" : "Show first image"}
            onClick={toggleView}
          >
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}
