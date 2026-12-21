// Totals Claude Code's token usage per day from its local session logs and writes them to
// src/data/claude-code-tokens.json, which the activity graph on the home page reads.
// Only daily totals leave this machine: no prompts, code or file paths.
//
// Usage: npm run tokens:sync
import { createReadStream } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

const LOGS_DIR = join(homedir(), '.claude', 'projects');
const OUTPUT_FILE = new URL('../src/data/claude-code-tokens.json', import.meta.url);
const TIME_ZONE = 'America/Toronto';

// The same four counts Anthropic bills for: prompt, generated, cache-write and cache-read tokens.
const TOKEN_FIELDS = ['input_tokens', 'output_tokens', 'cache_creation_input_tokens', 'cache_read_input_tokens'];

const toLocalDate = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format;

async function findLogFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.jsonl')).map((entry) => join(entry.parentPath, entry.name));
}

function readUsage(line) {
  // Most lines are prompts and tool output; skip them before paying for JSON.parse.
  if (!line.includes('"usage"')) return null;
  try {
    const entry = JSON.parse(line);
    const usage = entry.message?.usage;
    if (entry.type !== 'assistant' || !usage || !entry.timestamp) return null;
    const tokens = TOKEN_FIELDS.reduce((sum, field) => sum + (usage[field] ?? 0), 0);
    return { responseKey: `${entry.message.id}:${entry.requestId}`, date: toLocalDate(new Date(entry.timestamp)), tokens };
  } catch {
    return null;
  }
}

// One API response is logged once per content block, each line repeating its usage, so count each response once.
async function addFileUsage(file, tokensByDate, countedResponses) {
  const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
  for await (const line of lines) {
    const usage = readUsage(line);
    if (!usage || countedResponses.has(usage.responseKey)) continue;
    countedResponses.add(usage.responseKey);
    tokensByDate.set(usage.date, (tokensByDate.get(usage.date) ?? 0) + usage.tokens);
  }
}

async function readSavedTokens() {
  try {
    const saved = JSON.parse(await readFile(OUTPUT_FILE, 'utf8'));
    return new Map(saved.days.map((day) => [day.date, day.tokens]));
  } catch {
    return new Map();
  }
}

// Claude Code deletes session logs after a while (cleanupPeriodDays), so the logs alone forget old days.
// Keep every saved day, and take the larger total for a day both have: a day's logs only shrink by being deleted.
function mergeTokens(saved, fromLogs) {
  const merged = new Map(saved);
  for (const [date, tokens] of fromLogs) merged.set(date, Math.max(tokens, merged.get(date) ?? 0));
  return merged;
}

async function main() {
  const files = await findLogFiles(LOGS_DIR);
  const tokensFromLogs = new Map();
  const countedResponses = new Set();
  for (const file of files) await addFileUsage(file, tokensFromLogs, countedResponses);
  const tokensByDate = mergeTokens(await readSavedTokens(), tokensFromLogs);

  const days = [...tokensByDate]
    .filter(([, tokens]) => tokens > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, tokens]) => ({ date, tokens }));
  // No run timestamp: a sync that finds no new usage leaves the file byte-for-byte unchanged.
  const report = { timeZone: TIME_ZONE, days };

  await writeFile(OUTPUT_FILE, `${JSON.stringify(report, null, 2)}\n`);
  const total = days.reduce((sum, day) => sum + day.tokens, 0);
  console.log(`${files.length} logs, ${countedResponses.size} responses, ${days.length} active days, ${total.toLocaleString()} tokens`);
}

await main();
