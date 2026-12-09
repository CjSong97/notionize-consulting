import type { CSSProperties } from "react";

const fade =
  "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)";

const style: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage: fade,
  WebkitMaskImage: fade,
};

export function GridPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-50"
      style={style}
    />
  );
}
