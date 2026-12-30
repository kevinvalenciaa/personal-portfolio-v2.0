"use client";

import React from 'react';
import { MotionConfig, motion, useMotionValue, useTransform } from 'framer-motion';

import type { ActivityCalendar } from './activity-calendar';
import { useClaudeCodeCalendar, useGithubCalendar } from './activity-data';
import { ActivityHeatmap, HEATMAP_FOOTPRINT, type HeatmapLayer } from './activity-heatmap';
import { type ActivitySource, ACTIVITY_SOURCES } from './activity-sources';
import { ComparisonHandle, revealedClipPath } from './comparison-handle';

/** GitHub contributions, with a handle that sweeps Claude Code tokens in over them from the left. */
export function ActivityGraph() {
  const github = useLayer(useGithubCalendar(), ACTIVITY_SOURCES.github);
  const claude = useLayer(useClaudeCodeCalendar(), ACTIVITY_SOURCES.claude);
  // A motion value rather than state, so the sweep moves the handle and the wipe without re-rendering the year.
  const handlePosition = useMotionValue(0);
  const claudeClipPath = useTransform(handlePosition, revealedClipPath);

  return (
    <MotionConfig reducedMotion="user">
      <div className="group/graph relative w-full select-none" style={HEATMAP_FOOTPRINT}>
        {github && (
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] } }}
          >
            <ActivityHeatmap layer={github} />
            {claude && (
              <motion.div className="absolute inset-0" style={{ clipPath: claudeClipPath }}>
                <ActivityHeatmap layer={claude} />
              </motion.div>
            )}
          </motion.div>
        )}
        {github && claude && <ComparisonHandle position={handlePosition} base={github} revealed={claude} />}
      </div>
    </MotionConfig>
  );
}

function useLayer(calendar: ActivityCalendar | null, source: ActivitySource): HeatmapLayer | null {
  return React.useMemo(() => (calendar ? { calendar, source } : null), [calendar, source]);
}
