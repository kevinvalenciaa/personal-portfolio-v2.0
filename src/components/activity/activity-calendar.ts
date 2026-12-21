export type ActivityDay = { date: string; count: number };

export type ActivityCalendar = {
  weeks: ActivityDay[][];
  total: number;
  /** Lowest count for intensity levels 1 to 4; a count of 0 is level 0. */
  levelThresholds: readonly number[];
};

export type MonthLabel = { label: string; weekIndex: number };

/** As many weeks as fit the hero column at 13px a week. */
export const VISIBLE_WEEKS = 51;

const MS_PER_DAY = 86_400_000;
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MIN_WEEKS_BETWEEN_MONTH_LABELS = 3;
const MIN_WEEKS_UNDER_LAST_MONTH_LABEL = 2;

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

export function activityLevel(count: number, thresholds: readonly number[]) {
  return thresholds.filter((threshold) => count >= threshold).length;
}

export function monthLabels(weeks: ActivityDay[][]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  weeks.forEach((week, weekIndex) => {
    const month = parseDay(week[0].date).getUTCMonth();
    if (labels.at(-1)?.label !== MONTH_NAMES[month]) labels.push({ label: MONTH_NAMES[month], weekIndex });
  });

  // A month needs a few columns under it, or its label runs into the next one.
  return labels.filter((label, index) => {
    const nextLabel = labels[index + 1];
    if (nextLabel) return nextLabel.weekIndex - label.weekIndex >= MIN_WEEKS_BETWEEN_MONTH_LABELS;
    return weeks.length - label.weekIndex >= MIN_WEEKS_UNDER_LAST_MONTH_LABEL;
  });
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
