import React from 'react';

import claudeCodeTokens from '@/data/claude-code-tokens.json';
import { type ActivityCalendar, calendarWeeks } from './activity-calendar';

type GithubContributionsResponse = {
  totalContributions: number;
  weeks: { contributionDays: { contributionCount: number; date: string }[] }[];
};

const GITHUB_LEVEL_THRESHOLDS = [1, 4, 7, 10];

export function useGithubCalendar() {
  const [calendar, setCalendar] = React.useState<ActivityCalendar | null>(null);

  React.useEffect(() => {
    fetch('/api/github')
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub contributions request failed: ${response.status}`);
        return response.json() as Promise<GithubContributionsResponse>;
      })
      .then((contributions) => setCalendar(githubCalendar(contributions)))
      .catch((error) => console.error(error));
  }, []);

  return calendar;
}

function githubCalendar(contributions: GithubContributionsResponse): ActivityCalendar {
  const days = contributions.weeks.flatMap((week) => week.contributionDays);
  const countsByDate = new Map(days.map((day) => [day.date, day.contributionCount]));
  return {
    weeks: calendarWeeks(countsByDate, days[days.length - 1].date),
    total: contributions.totalContributions,
    levelThresholds: GITHUB_LEVEL_THRESHOLDS,
  };
}

/** Daily totals written by `npm run tokens:sync`, shown up to today in the time zone they were counted in. */
export function claudeCodeCalendar(): ActivityCalendar {
  const countsByDate = new Map(claudeCodeTokens.days.map((day) => [day.date, day.tokens]));
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: claudeCodeTokens.timeZone }).format(new Date());
  const weeks = calendarWeeks(countsByDate, today);
  const activeCounts = weeks.flat().map((day) => day.count).filter((count) => count > 0);

  return {
    weeks,
    total: activeCounts.reduce((sum, count) => sum + count, 0),
    levelThresholds: quartileThresholds(activeCounts),
  };
}

// Token counts span orders of magnitude, so fixed steps would paint nearly every day the same color.
// Quartiles of the active days spread them evenly across the four colors instead.
function quartileThresholds(activeCounts: number[]) {
  const sorted = [...activeCounts].sort((a, b) => a - b);
  const quantile = (fraction: number) => sorted[Math.floor(fraction * (sorted.length - 1))];
  return [1, quantile(0.25), quantile(0.5), quantile(0.75)];
}
