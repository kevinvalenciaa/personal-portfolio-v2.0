export type ActivityDay = { date: string; count: number };

export type ActivityCalendar = {
  weeks: ActivityDay[][];
  /** Every count from January 1 through the last day, including days older than the visible weeks. */
  totalThisYear: number;
  /** Lowest count for intensity levels 1 to 4; a count of 0 is level 0. */
  levelThresholds: readonly number[];
};

/** About a year of weeks; the heatmap scales its cells to fit whatever column it sits in. */
export const VISIBLE_WEEKS = 51;

const MS_PER_DAY = 86_400_000;

// Dates stay YYYY-MM-DD strings and all math runs in UTC, so no time zone or DST shift can move a day.
function parseDay(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

function formatIsoDay(day: Date) {
  return day.toISOString().slice(0, 10);
}

/** Sunday-first weeks, like GitHub's, ending on `lastDate`. */
export function calendarWeeks(countsByDate: ReadonlyMap<string, number>, lastDate: string): ActivityDay[][] {
  const last = parseDay(lastDate);
  const daysBack = last.getUTCDay() + (VISIBLE_WEEKS - 1) * 7;
  const weeks: ActivityDay[][] = [];

  for (let day = new Date(last.getTime() - daysBack * MS_PER_DAY); day <= last; day = new Date(day.getTime() + MS_PER_DAY)) {
    if (day.getUTCDay() === 0) weeks.push([]);
    const date = formatIsoDay(day);
    weeks[weeks.length - 1].push({ date, count: countsByDate.get(date) ?? 0 });
  }
  return weeks;
}

export function yearToDateTotal(countsByDate: ReadonlyMap<string, number>, lastDate: string) {
  const yearStart = `${lastDate.slice(0, 4)}-01-01`;
  let total = 0;
  for (const [date, count] of countsByDate) {
    const isThisYear = date >= yearStart && date <= lastDate;
    if (isThisYear) total += count;
  }
  return total;
}

export function activityLevel(count: number, thresholds: readonly number[]) {
  return thresholds.filter((threshold) => count >= threshold).length;
}

const dayFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDay(date: string) {
  return dayFormat.format(parseDay(date));
}
