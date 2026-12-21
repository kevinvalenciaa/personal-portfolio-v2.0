"use client";

import React from 'react';
import { motion } from 'framer-motion';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { type ActivityCalendar, type ActivityDay, activityLevel, formatDay, monthLabels } from './activity-calendar';
import type { ActivitySource } from './activity-sources';

const WEEK_COLUMN_PX = 13;
const EASE_OUT = [0.21, 0.47, 0.32, 0.98] as const;
const WEEK_STAGGER_S = 0.012;

type ActivityHeatmapProps = { calendar: ActivityCalendar; source: ActivitySource };

export function ActivityHeatmap({ calendar, source }: ActivityHeatmapProps) {
  const labels = React.useMemo(() => monthLabels(calendar.weeks), [calendar.weeks]);
  const colorOf = (day: ActivityDay) => source.palette[activityLevel(day.count, calendar.levelThresholds)];
  const scrollerRef = React.useRef<HTMLDivElement>(null);

  // Narrow screens scroll the year sideways; open on the latest weeks, where the activity is.
  React.useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, []);

  return (
    <div className="w-full">
      <div ref={scrollerRef} className="overflow-x-auto">
        <div className="min-w-max">
          <motion.div
            className="relative mb-3 h-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {labels.map((month) => (
              <span
                key={month.weekIndex}
                className="absolute text-[10px] text-muted-foreground"
                style={{ left: `${month.weekIndex * WEEK_COLUMN_PX}px` }}
              >
                {month.label}
              </span>
            ))}
          </motion.div>
          <div className="flex gap-[3px]">
            <TooltipProvider delayDuration={0}>
              {calendar.weeks.map((week, weekIndex) => (
                <motion.div
                  key={week[0].date}
                  className="flex flex-col gap-[3px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.15 + weekIndex * WEEK_STAGGER_S, ease: EASE_OUT }}
                >
                  {week.map((day) => (
                    <Tooltip key={day.date}>
                      <TooltipTrigger asChild>
                        <div
                          className="w-[10px] h-[10px] rounded-[2px] hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                          style={{ backgroundColor: colorOf(day) }}
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top" sideOffset={5} className="z-[100]">
                        <p className="text-primary-foreground/70">{source.describeCount(day.count)}</p>
                        <p className="text-primary-foreground/70">{formatDay(day.date)}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </motion.div>
              ))}
            </TooltipProvider>
          </div>
        </div>
      </div>
      <motion.div
        className="flex justify-between items-end mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <span className="text-[11px] text-muted-foreground">
          {source.describeCount(calendar.total)} in the last year
        </span>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            {source.palette.map((color) => (
              <div key={color} className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: color }} />
            ))}
          </div>
          <span>More</span>
        </div>
      </motion.div>
    </div>
  );
}
