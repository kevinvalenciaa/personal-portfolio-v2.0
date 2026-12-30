import React from 'react';

import type { ClaudeCodeTokensReport } from '@/lib/claude-code-tokens';
import { type ActivityCalendar, calendarWeeks, yearToDateTotal } from './activity-calendar';

type GithubContributionsResponse = {
  weeks: { contributionDays: { contributionCount: number; date: string }[] }[];
};

const GITHUB_LEVEL_THRESHOLDS = [1, 4, 7, 10];

export function useGithubCalendar() {
  return useFetchedCalendar('/api/github', githubCalendar);
}

export function useClaudeCodeCalendar() {
  return useFetchedCalendar('/api/claude-code', claudeCodeCalendar);
}

function useFetchedCalendar<Response>(url: string, toCalendar: (response: Response) => ActivityCalendar) {
  const [calendar, setCalendar] = React.useState<ActivityCalendar | null>(null);

  React.useEffect(() => {
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`${url} request failed: ${response.status}`);
        return response.json() as Promise<Response>;
      })
      .then((body) => setCalendar(toCalendar(body)))
      .catch((error) => console.error(error));
  }, [url, toCalendar]);

  return calendar;
}

function githubCalendar(contributions: GithubContributionsResponse): ActivityCalendar {
  const days = contributions.weeks.flatMap((week) => week.contributionDays);
  const countsByDate = new Map(days.map((day) => [day.date, day.contributionCount]));
  const lastDate = days[days.length - 1].date;
  return {
    weeks: calendarWeeks(countsByDate, lastDate),
    totalThisYear: yearToDateTotal(countsByDate, lastDate),
    levelThresholds: GITHUB_LEVEL_THRESHOLDS,
  };
}

/** Daily totals shown up to today in the time zone they were counted in. */
function claudeCodeCalendar(report: ClaudeCodeTokensReport): ActivityCalendar {
  const countsByDate = new Map(report.days.map((day) => [day.date, day.tokens]));
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: report.timeZone }).format(new Date());
  const weeks = calendarWeeks(countsByDate, today);
  const activeCounts = weeks.flat().map((day) => day.count).filter((count) => count > 0);

  return {
    weeks,
    totalThisYear: yearToDateTotal(countsByDate, today),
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
