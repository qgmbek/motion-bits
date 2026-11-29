const code = `"use client";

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
                className={\`hover-image-switch-image\${activeView === index ? " is-visible" : ""}\`}
                src={image.src}
                alt={activeView === index ? image.alt : ""}
                aria-hidden={activeView !== index}
                draggable={false}
              />
            ))
          : [0, 1].map((view) => (
              <div
                key={view}
                className={\`hover-image-switch-scene hover-image-switch-scene-\${view + 1}\${activeView === view ? " is-visible" : ""}\`}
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
`;

export default code;

export const css = `.hover-image-switch-card {
  position: relative;
  container-type: inline-size;
  width: min(100%, 34rem);
  max-height: 100%;
  min-width: 0;
  aspect-ratio: 1.42;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 1.35rem;
  background: #202126;
  box-shadow: 0 1.5rem 4rem -2rem rgb(0 0 0 / 70%);
  color: #fff;
  text-align: left;
  isolation: isolate;
}

.hover-image-switch-media,
.hover-image-switch-shade,
.hover-image-switch-image,
.hover-image-switch-scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hover-image-switch-media { overflow: hidden; background: #282a31; }

.hover-image-switch-image {
  object-fit: cover;
  opacity: 0;
  transform: scale(1.045);
  transition: opacity 500ms ease, transform 850ms cubic-bezier(0.2, 0.7, 0.2, 1);
  user-select: none;
}

.hover-image-switch-scene {
  opacity: 0;
  transform: scale(1.045);
  transition: opacity 500ms ease, transform 850ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.hover-image-switch-scene-1 {
  background:
    linear-gradient(90deg, transparent 0 61%, rgb(255 255 255 / 54%) 61.2% 61.8%, transparent 62% 73%, rgb(255 255 255 / 42%) 73.2% 73.8%, transparent 74%),
    linear-gradient(0deg, rgb(44 43 42 / 78%) 0 22%, transparent 22.3%),
    radial-gradient(ellipse at 68% 68%, rgb(223 178 121 / 72%), transparent 27%),
    linear-gradient(128deg, #777c75 0%, #d1c6b2 48%, #6d6258 100%);
}

.hover-image-switch-scene-2 {
  background:
    linear-gradient(90deg, transparent 0 27%, rgb(255 255 255 / 58%) 27.2% 27.8%, transparent 28% 46%, rgb(255 255 255 / 36%) 46.2% 46.8%, transparent 47%),
    linear-gradient(0deg, rgb(27 37 39 / 76%) 0 31%, transparent 31.3%),
    radial-gradient(ellipse at 76% 46%, rgb(116 167 156 / 58%), transparent 30%),
    linear-gradient(132deg, #263c3d 0%, #9fa99a 49%, #c9bba7 100%);
}

.hover-image-switch-image.is-visible,
.hover-image-switch-scene.is-visible {
  opacity: 1;
  transform: scale(1);
}

.hover-image-switch-shade {
  background: linear-gradient(180deg, rgb(9 10 14 / 4%) 20%, rgb(9 10 14 / 24%) 48%, rgb(9 10 14 / 88%) 100%);
  pointer-events: none;
}

.hover-image-switch-content {
  position: absolute;
  inset: auto 0 0;
  display: grid;
  gap: 1.15rem;
  padding: clamp(1.25rem, 5cqw, 2rem);
}

.hover-image-switch-heading p {
  margin: 0 0 0.55rem;
  color: #d3d5e2;
  font: 700 0.62rem/1.2 var(--font-manrope, Inter), sans-serif;
  letter-spacing: 0.15em;
}

.hover-image-switch-heading h2 {
  margin: 0;
  color: #fff;
  font: 650 clamp(1.7rem, 7cqw, 2.5rem)/1.02 var(--font-manrope, Inter), sans-serif;
  letter-spacing: -0.065em;
  text-wrap: balance;
}

.hover-image-switch-heading > span {
  display: block;
  margin-top: 0.55rem;
  color: rgb(255 255 255 / 78%);
  font: 450 clamp(0.78rem, 3cqw, 0.9rem)/1.45 var(--font-manrope, Inter), sans-serif;
}

.hover-image-switch-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.8rem;
  border-top: 1px solid rgb(255 255 255 / 27%);
}

.hover-image-switch-view {
  color: rgb(255 255 255 / 75%);
  font: 650 0.68rem/1 var(--font-manrope, Inter), sans-serif;
}

.hover-image-switch-footer button {
  display: inline-flex;
  min-height: 2.3rem;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
  padding: 0.55rem 0.8rem;
  border: 1px solid rgb(255 255 255 / 32%);
  border-radius: 999px;
  background: rgb(15 16 20 / 36%);
  color: #fff;
  cursor: pointer;
  font: 650 0.72rem/1 var(--font-manrope, Inter), sans-serif;
  backdrop-filter: blur(12px);
  transition: background-color 180ms ease, border-color 180ms ease;
}

.hover-image-switch-footer button:hover {
  border-color: rgb(255 255 255 / 65%);
  background: rgb(15 16 20 / 65%);
}

.hover-image-switch-footer button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .hover-image-switch-image,
  .hover-image-switch-scene,
  .hover-image-switch-footer button { transition: none; }
}
`;
