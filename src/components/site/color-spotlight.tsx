'use client';

import type { CSSProperties, PointerEvent } from 'react';

const SPOTLIGHT_RADIUS_PX = 64;

/** A name and the colours it lights up in, laid left to right across it, each in its own band. */
export type SpotlitName = { name: string; colors: readonly string[] };

/** A name that glows in its colours wherever the cursor rests on it. */
export function ColorSpotlight({ name, colors }: SpotlitName) {
  const spotlight = `radial-gradient(circle ${SPOTLIGHT_RADIUS_PX}px at var(--cursor-x, 50%) var(--cursor-y, 50%), #000 30%, transparent)`;
  const colorLayer: CSSProperties = {
    backgroundImage: colorBands(colors),
    maskImage: spotlight,
    WebkitMaskImage: spotlight,
  };

  return (
    <span onPointerMove={trackCursor} className="group/spotlight relative inline-block">
      {name}
      <span
        aria-hidden
        style={colorLayer}
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
      >
        {name}
      </span>
    </span>
  );
}

function trackCursor(event: PointerEvent<HTMLSpanElement>) {
  const name = event.currentTarget;
  const bounds = name.getBoundingClientRect();
  name.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`);
  name.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`);
}

/** Even bands of colour that blend into each other across a short seam. */
function colorBands(colors: readonly string[]) {
  const bandWidth = 100 / colors.length;
  const seam = bandWidth / 4;
  const stops = colors.map((color, index) => {
    const start = index === 0 ? 0 : index * bandWidth + seam;
    const end = index === colors.length - 1 ? 100 : (index + 1) * bandWidth - seam;
    return `${color} ${start}% ${end}%`;
  });
  return `linear-gradient(90deg, ${stops.join(', ')})`;
}
