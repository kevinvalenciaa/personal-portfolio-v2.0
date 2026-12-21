// Reads Claude Code's token counts out of an OpenTelemetry metrics export (OTLP over HTTP/JSON).
// Only the fields token counting needs are typed; everything else in the export is ignored.

type OtlpAttribute = { key: string; value?: { stringValue?: string } };

type OtlpNumberDataPoint = {
  timeUnixNano?: string | number;
  asInt?: string | number;
  asDouble?: number;
  attributes?: OtlpAttribute[];
};

type OtlpMetric = {
  name?: string;
  sum?: { aggregationTemporality?: number | string; dataPoints?: OtlpNumberDataPoint[] };
};

export type OtlpMetricsExport = {
  resourceMetrics?: { scopeMetrics?: { metrics?: OtlpMetric[] }[] }[];
};

const TOKEN_USAGE_METRIC = 'claude_code.token.usage';
// The same four counts the history was built from: prompt, generated, cache-write and cache-read tokens.
const COUNTED_TOKEN_TYPES = new Set(['input', 'output', 'cacheRead', 'cacheCreation']);
// Each delta point holds only the tokens since the previous export, so adding them up never double counts.
// A cumulative point repeats earlier tokens, so those are skipped.
const DELTA_TEMPORALITY = new Set<number | string>([1, 'AGGREGATION_TEMPORALITY_DELTA']);
const NANOS_PER_MILLI = BigInt(1_000_000);

export function tokensByLocalDate(metricsExport: OtlpMetricsExport, timeZone: string) {
  const toLocalDate = new Intl.DateTimeFormat('en-CA', { timeZone }).format;
  const tokensByDate = new Map<string, number>();

  for (const point of deltaTokenUsagePoints(metricsExport)) {
    const tokens = Number(point.asInt ?? point.asDouble ?? 0);
    const isCountable = Number.isFinite(tokens) && tokens > 0 && COUNTED_TOKEN_TYPES.has(tokenType(point));
    if (!isCountable || point.timeUnixNano === undefined) continue;

    const date = toLocalDate(new Date(Number(BigInt(point.timeUnixNano) / NANOS_PER_MILLI)));
    tokensByDate.set(date, (tokensByDate.get(date) ?? 0) + Math.round(tokens));
  }
  return tokensByDate;
}

function deltaTokenUsagePoints(metricsExport: OtlpMetricsExport) {
  return (metricsExport.resourceMetrics ?? [])
    .flatMap((resource) => resource.scopeMetrics ?? [])
    .flatMap((scope) => scope.metrics ?? [])
    .filter((metric) => metric.name === TOKEN_USAGE_METRIC)
    .filter((metric) => DELTA_TEMPORALITY.has(metric.sum?.aggregationTemporality ?? ''))
    .flatMap((metric) => metric.sum?.dataPoints ?? []);
}

function tokenType(point: OtlpNumberDataPoint) {
  return point.attributes?.find((attribute) => attribute.key === 'type')?.value?.stringValue ?? '';
}
