const code = `"use client";

import "./GradientBorder.css";

export default function GradientBorder() {
  return (
    <div className="gradient-border-shell">
      <span className="gradient-border-orbit" aria-hidden="true" />
      <div className="gradient-border-surface" />
    </div>
  );
}
`;

export default code;

export const css = `.gradient-border-shell {
  --gradient-border-radius: 1.5rem;
  position: relative;
  isolation: isolate;
  width: min(100%, 29rem);
  min-height: 12rem;
  aspect-ratio: 1.6;
  overflow: hidden;
  border-radius: var(--gradient-border-radius);
  background: #151620;
  box-shadow: 0 1.5rem 4rem -2.5rem rgb(0 0 0 / 80%);
}

.gradient-border-orbit {
  position: absolute;
  z-index: 0;
  top: -150%;
  left: -75%;
  width: 250%;
  height: 400%;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    #7457ff 0%,
    #5368ff 12%,
    #408eff 25%,
    #36c7f2 38%,
    #56e0d0 51%,
    #8ce8c7 63%,
    #75c5ff 75%,
    #8581ff 87%,
    #d477dc 95%,
    #7457ff 100%
  );
  animation: gradient-border-orbit 8s linear infinite;
  pointer-events: none;
}

.gradient-border-surface {
  position: absolute;
  z-index: 1;
  inset: 2px;
  border: 1px solid rgb(255 255 255 / 5%);
  border-radius: calc(var(--gradient-border-radius) - 2px);
  background: linear-gradient(145deg, #11121a 0%, #0d0e13 70%, #101116 100%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 4%);
}

@keyframes gradient-border-orbit {
  to { transform: rotate(1turn); }
}

@media (prefers-reduced-motion: reduce) {
  .gradient-border-orbit {
    animation: none;
  }
}
`;
