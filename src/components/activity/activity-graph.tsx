"use client";

import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import type { ActivityCalendar } from './activity-calendar';
import { claudeCodeCalendar, useGithubCalendar } from './activity-data';
import { ActivityHeatmap } from './activity-heatmap';
import { ACTIVITY_SOURCES, type ActivitySourceId, NEXT_SOURCE } from './activity-sources';

// Lands just after the socials row, the last of the hero's staggered entrances.
const TOGGLE_ENTRANCE_DELAY_S = 1.2;

export function ActivityGraph() {
  const [sourceId, setSourceId] = React.useState<ActivitySourceId>('github');
  const githubCalendar = useGithubCalendar();
  const claudeCalendar = React.useMemo(claudeCodeCalendar, []);
  const calendars: Record<ActivitySourceId, ActivityCalendar | null> = { github: githubCalendar, claude: claudeCalendar };
  const calendar = calendars[sourceId];

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full select-none">
        <motion.div
          className="flex justify-end mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: TOGGLE_ENTRANCE_DELAY_S }}
        >
          <SourceToggle sourceId={sourceId} onToggle={() => setSourceId(NEXT_SOURCE[sourceId])} />
        </motion.div>
        <div className="h-[150px]">
          <AnimatePresence mode="wait">
            {calendar && (
              <motion.div
                key={sourceId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] } }}
                exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
              >
                <ActivityHeatmap calendar={calendar} source={ACTIVITY_SOURCES[sourceId]} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

type SourceToggleProps = { sourceId: ActivitySourceId; onToggle: () => void };

function SourceToggle({ sourceId, onToggle }: SourceToggleProps) {
  const { Icon, iconClassName } = ACTIVITY_SOURCES[sourceId];
  const { showLabel } = ACTIVITY_SOURCES[NEXT_SOURCE[sourceId]];

  return (
    <button
      type="button"
      aria-label={showLabel}
      onClick={onToggle}
      className="group grid place-items-center w-6 h-6 rounded-[6px] cursor-pointer transition-colors duration-200 hover:bg-[#f5f5f5]"
    >
      {/* Both icons share one grid cell, so the old one spins out while the new one spins in. */}
      <AnimatePresence initial={false}>
        <motion.span
          key={sourceId}
          className={cn('[grid-area:1/1] flex transition-colors duration-200', iconClassName)}
          initial={{ rotate: -180, scale: 0.6, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 180, scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Icon size={14} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
