import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

import { addDailyTokens, TOKENS_TIME_ZONE } from '@/lib/claude-code-tokens';
import { type OtlpMetricsExport, tokensByLocalDate } from '@/lib/otlp-token-usage';

// Claude Code's OpenTelemetry exporter posts its metrics here about once a minute while it runs.
// Set up on the machine running Claude Code, in ~/.claude/settings.json "env":
//   CLAUDE_CODE_ENABLE_TELEMETRY=1, OTEL_METRICS_EXPORTER=otlp, OTEL_EXPORTER_OTLP_PROTOCOL=http/json,
//   OTEL_EXPORTER_OTLP_METRICS_ENDPOINT=https://www.kevinvalencia.ca/api/claude-code/otel/v1/metrics,
//   OTEL_EXPORTER_OTLP_METRICS_HEADERS=Authorization=Bearer <CLAUDE_CODE_TELEMETRY_TOKEN>,
//   OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE=delta
export async function POST(request: Request) {
  const expectedToken = process.env.CLAUDE_CODE_TELEMETRY_TOKEN;
  if (!expectedToken) return NextResponse.json({ error: 'Telemetry token not configured' }, { status: 503 });
  if (!hasBearerToken(request, expectedToken)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ error: 'Send OTLP as http/json' }, { status: 415 });
  }

  let tokensByDate: Map<string, number>;
  try {
    tokensByDate = tokensByLocalDate((await request.json()) as OtlpMetricsExport, TOKENS_TIME_ZONE);
  } catch {
    return NextResponse.json({ error: 'Malformed OTLP metrics export' }, { status: 400 });
  }

  await addDailyTokens(Redis.fromEnv(), tokensByDate);
  return NextResponse.json({});
}

function hasBearerToken(request: Request, expectedToken: string) {
  const sent = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${expectedToken}`);
  return sent.length === expected.length && timingSafeEqual(sent, expected);
}
