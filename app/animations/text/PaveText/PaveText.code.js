const code = `import type { CSSProperties, ReactNode } from "react";
import "./PaveText.css";

const crystalTile = encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'><defs><linearGradient id='rim' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#fff'/><stop offset='.42' stop-color='#899795'/><stop offset='.54' stop-color='#f8fff8'/><stop offset='1' stop-color='#52605e'/></linearGradient><radialGradient id='table' cx='.28' cy='.22' r='.88'><stop stop-color='#fff'/><stop offset='.46' stop-color='#e2ebe7'/><stop offset='1' stop-color='#6e7c79'/></radialGradient><g id='gem'><circle r='5.5' fill='url(#rim)'/><path d='M-2.4-4.55h4.8L4.7-2.2v4.4L2.4 4.55h-4.8L-4.7 2.2v-4.4Z' fill='url(#table)' stroke='#fbfff7' stroke-opacity='.8' stroke-width='.4'/><path d='m-2.4-4.55 1.1 2.1h2.6l1.1-2.1M-4.7-2.2l2.3.4v3.5l-2.3.5m9.4-4.4-2.3.4v3.5l2.3.5M-2.4 4.55l1.1-2.1h2.6l1.1 2.1' stroke='#fff' stroke-opacity='.72' stroke-width='.35'/><path d='m-2.4-4.55 1.1 2.1h2.6l1.1-2.1Z' fill='#fff' fill-opacity='.58'/><circle cx='-2.65' cy='-3.2' r='.65' fill='#fff'/></g></defs><use href='#gem' x='9' y='9'/><use href='#gem' x='27' y='27' transform='rotate(15 27 27)'/><path d='m27 4 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z' fill='#fff' fill-opacity='.8'/></svg>");

type PaveTextProps = {
  children?: ReactNode;
  className?: string;
  tint?: string;
  shimmer?: boolean;
};

export default function PaveText({
  children = "Make a moment.",
  className,
  tint = "var(--accent, #d0ff71)",
  shimmer = true,
}: PaveTextProps) {
  return (
    <span
      className={"mb-pave-text" + (className ? " " + className : "")}
      data-shimmer={shimmer}
      style={{
        "--pave-tint": tint,
        "--pave-crystal-field": 'url("data:image/svg+xml,' + crystalTile + '")',
      } as CSSProperties}
    >
      {children}
    </span>
  );
}`;

export default code;

export const css = `.mb-pave-text {
  --pave-tint: #d0ff71;
  --pave-crystal-field: none;
  display: inline-block;
  color: var(--pave-tint);
  background-image:
    linear-gradient(112deg, transparent 38%, #fff 49%, #fff4 52%, transparent 60%),
    var(--pave-crystal-field),
    linear-gradient(138deg, #fff 0%, var(--pave-tint) 34%, #a2afad 51%, #f5f7f0 68%, #687573 100%);
  background-position: 220% center, center, center;
  background-repeat: no-repeat, repeat, no-repeat;
  background-size: 220% 100%, 36px 36px, 100% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-decoration: none;
  vertical-align: baseline;
}

.mb-pave-text[data-shimmer="true"] {
  animation: pave-text-shimmer 8s cubic-bezier(.45, 0, .55, 1) infinite;
}

@keyframes pave-text-shimmer {
  0%, 60% { background-position: 220% center, center, center; }
  82%, 100% { background-position: -180% center, center, center; }
}

@media (prefers-reduced-motion: reduce) {
  .mb-pave-text[data-shimmer="true"] { animation: none; }
}

@media (forced-colors: active) {
  .mb-pave-text {
    color: CanvasText;
    background: none;
    -webkit-text-fill-color: CanvasText;
  }
}
`;
