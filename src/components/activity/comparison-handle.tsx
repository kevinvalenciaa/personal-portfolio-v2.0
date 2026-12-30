"use client";

import React from 'react';
import {
  AnimatePresence,
  animate,
  type MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { HeatmapLayer } from './activity-heatmap';

/** How far past each end of the heatmap the handle rests, so at either end it stands beside the year, not on it. */
const OVERHANG_PX = 6;
const HALFWAY = 0.5;
const TRAVEL_DURATION_S = 0.9;
const TRAVEL_EASE = [0.65, 0, 0.35, 1] as const;

type TrackEnd = 0 | 1;

/** The handle's distance from the heatmap's left edge, for a position from 0 (left end) to 1 (right end). */
function handleOffset(position: number) {
  return `(${position} * (100% + ${2 * OVERHANG_PX}px) - ${OVERHANG_PX}px)`;
}

/** Clips a layer laid over the heatmap to the part left of the handle. */
export function revealedClipPath(position: number) {
  return `inset(0 max(0px, calc(100% - ${handleOffset(position)})) 0 0)`;
}

type ComparisonHandleProps = {
  /** 0 at the left end of the heatmap, 1 at the right end. */
  position: MotionValue<number>;
  /** The layer the heatmap shows right of the handle. */
  base: HeatmapLayer;
  /** The layer the heatmap shows left of the handle. */
  revealed: HeatmapLayer;
};

/**
 * A vertical bar beside the heatmap that sweeps to the opposite end when clicked, wiping one layer in over the other.
 * It shows while the heatmap is hovered; hovering the bar shows the icon of the layer filling most of the heatmap,
 * with a tooltip giving that layer's total for the year.
 */
export function ComparisonHandle({ position, base, revealed }: ComparisonHandleProps) {
  const [destination, setDestination] = React.useState<TrackEnd>(0);
  const [isTravelling, setTravelling] = React.useState(false);
  const [isPastHalfway, setPastHalfway] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();
  const left = useTransform(position, (current) => `calc${handleOffset(current)}`);

  useMotionValueEvent(position, 'change', (current) => setPastHalfway(current >= HALFWAY));
  React.useEffect(() => () => position.stop(), [position]);

  const shown = isPastHalfway ? revealed : base;
  const nextDestination: TrackEnd = destination === 0 ? 1 : 0;
  const nextLayer = nextDestination === 1 ? revealed : base;

  function travelToOtherEnd() {
    setDestination(nextDestination);
    setTravelling(true);
    animate(position, nextDestination, {
      duration: prefersReducedMotion ? 0 : TRAVEL_DURATION_S,
      ease: TRAVEL_EASE,
      onComplete: () => setTravelling(false),
    });
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          type="button"
          aria-label={`Show ${nextLayer.source.name}`}
          data-travelling={isTravelling}
          onClick={travelToOtherEnd}
          className="group absolute -top-8 -bottom-0.5 w-5 -translate-x-1/2 cursor-pointer outline-none"
          style={{ left }}
        >
          <SourceIcon layer={shown} />
          <span
            aria-hidden
            className="absolute top-7.5 bottom-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-muted-foreground/40 opacity-0 transition-opacity duration-200 group-hover/graph:opacity-100 group-focus-visible:opacity-100 group-data-[travelling=true]:opacity-100 [@media(hover:none)]:opacity-100"
          />
        </motion.button>
      </TooltipTrigger>
      {/* Opens toward the heatmap, so at either end the tooltip stays over the column instead of hanging off it. */}
      <TooltipContent side="top" sideOffset={5} align={isPastHalfway ? 'end' : 'start'}>
        <p className="text-primary-foreground/70">
          {shown.source.describeCount(shown.calendar.totalThisYear)} this year
        </p>
      </TooltipContent>
    </Tooltip>
  );
}

function SourceIcon({ layer }: { layer: HeatmapLayer }) {
  const { name, Icon, iconClassName } = layer.source;

  return (
    <span className="absolute top-0 left-1/2 grid size-6 -translate-x-1/2 place-items-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[travelling=true]:opacity-100">
      {/* Both icons share one grid cell, so crossing halfway spins the old one out as the new one spins in. */}
      <AnimatePresence initial={false}>
        <motion.span
          key={name}
          className={cn('[grid-area:1/1] flex', iconClassName)}
          initial={{ rotate: -180, scale: 0.6, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 180, scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Icon size={14} />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
