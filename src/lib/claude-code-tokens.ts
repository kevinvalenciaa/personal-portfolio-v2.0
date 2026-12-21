import type { Redis } from '@upstash/redis';

/** Days are cut at midnight in this time zone. */
export const TOKENS_TIME_ZONE = 'America/Toronto';

// Each Vercel environment keeps its own totals, so local and preview testing never touches the live graph.
const DAILY_TOKENS_KEY = `claude-code:daily-tokens:${process.env.VERCEL_ENV ?? 'development'}`;

export type DailyTokens = { date: string; tokens: number };

export type ClaudeCodeTokensReport = { timeZone: string; days: DailyTokens[] };

export async function addDailyTokens(redis: Redis, tokensByDate: ReadonlyMap<string, number>) {
  if (tokensByDate.size === 0) return;
  const pipeline = redis.pipeline();
  for (const [date, tokens] of tokensByDate) pipeline.hincrby(DAILY_TOKENS_KEY, date, tokens);
  await pipeline.exec();
}

export async function readDailyTokens(redis: Redis): Promise<DailyTokens[]> {
  const tokensByDate = (await redis.hgetall<Record<string, number>>(DAILY_TOKENS_KEY)) ?? {};
  return Object.entries(tokensByDate)
    .map(([date, tokens]) => ({ date, tokens: Number(tokens) }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
