import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

import { type ClaudeCodeTokensReport, readDailyTokens, TOKENS_TIME_ZONE } from '@/lib/claude-code-tokens';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const report: ClaudeCodeTokensReport = { timeZone: TOKENS_TIME_ZONE, days: await readDailyTokens(Redis.fromEnv()) };
    return NextResponse.json(report);
  } catch {
    return NextResponse.json({ error: 'Failed to read Claude Code tokens' }, { status: 500 });
  }
}
