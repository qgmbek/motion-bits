"use client";

import "./GradientBorder.css";

export default function GradientBorder() {
  return (
    <div className="gradient-border-shell">
      <span className="gradient-border-orbit" aria-hidden="true" />
      <div className="gradient-border-surface" />
    </div>
  );
}
