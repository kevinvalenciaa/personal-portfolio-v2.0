"use client";

import React from 'react';
import { motion } from 'framer-motion';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { type ActivityCalendar, type ActivityDay, activityLevel, formatDay, VISIBLE_WEEKS } from './activity-calendar';
import type { ActivitySource } from './activity-sources';

const DAYS_PER_WEEK = 7;
const CELL_GAP_PX = 2;
const EASE_OUT = [0.21, 0.47, 0.32, 0.98] as const;
const WEEK_STAGGER_S = 0.012;

/** The heatmap's footprint, so the page holds still while a year loads. */
export const HEATMAP_FOOTPRINT: React.CSSProperties = { aspectRatio: `${VISIBLE_WEEKS} / ${DAYS_PER_WEEK}` };

/** One source's year, and how to draw it. */
export type HeatmapLayer = { calendar: ActivityCalendar; source: ActivitySource };

/** A year of days, one column per week. */
export function ActivityHeatmap({ layer }: { layer: HeatmapLayer }) {
  return (
    <div
      className="grid"
      style={{ gap: CELL_GAP_PX, gridTemplateColumns: `repeat(${layer.calendar.weeks.length}, minmax(0, 1fr))` }}
    >
      <TooltipProvider delayDuration={0}>
        {layer.calendar.weeks.map((week, weekIndex) => (
          <motion.div
            key={week[0].date}
            className="flex flex-col"
            style={{ gap: CELL_GAP_PX }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 + weekIndex * WEEK_STAGGER_S, ease: EASE_OUT }}
          >
            {week.map((day) => (
              <HeatmapCell key={day.date} day={day} layer={layer} />
            ))}
          </motion.div>
        ))}
      </TooltipProvider>
    </div>
  );
}

function HeatmapCell({ day, layer }: { day: ActivityDay; layer: HeatmapLayer }) {
  const { calendar, source } = layer;
  const color = source.palette[activityLevel(day.count, calendar.levelThresholds)];

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className="aspect-square w-full cursor-pointer rounded-[2px] transition-opacity duration-300 hover:opacity-80"
          style={{ backgroundColor: color }}
        />
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={5} className="z-[100]">
        <p className="text-primary-foreground/70">{source.describeCount(day.count)}</p>
        <p className="text-primary-foreground/70">{formatDay(day.date)}</p>
      </TooltipContent>
    </Tooltip>
  );
}
