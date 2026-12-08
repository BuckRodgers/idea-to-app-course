/**
 * A tiny structured logger.
 * - Every entry has a timestamp, a level, an event name and optional context.
 * - In production, debug/info are skipped so the console stays quiet.
 * - The last entries are kept in memory so an error screen can offer
 *   "Copy details" for a bug report (Module 12).
 * NEVER log secrets, passwords, tokens or full customer records.
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

export interface LogEntry {
  time: string
  level: LogLevel
  event: string
  context?: Record<string, unknown>
}

const MAX_RECENT_ENTRIES = 50
const LEVEL_ORDER: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 }
const minimumLevel: LogLevel = import.meta.env.PROD ? 'warn' : 'debug'

let recent: readonly LogEntry[] = []

function log(level: LogLevel, event: string, context?: Record<string, unknown>): void {
  const entry: LogEntry = { time: new Date().toISOString(), level, event, context }
  recent = [...recent, entry].slice(-MAX_RECENT_ENTRIES)
  if (LEVEL_ORDER[level] < LEVEL_ORDER[minimumLevel]) return

  const line = `[${entry.time}] ${level.toUpperCase()} ${event}`
  const method = level === 'debug' ? 'log' : level
  if (context) console[method](line, context)
  else console[method](line)
}

export const logger = {
  debug: (event: string, context?: Record<string, unknown>) => log('debug', event, context),
  info: (event: string, context?: Record<string, unknown>) => log('info', event, context),
  warn: (event: string, context?: Record<string, unknown>) => log('warn', event, context),
  error: (event: string, context?: Record<string, unknown>) => log('error', event, context),
  recentEntries: (): readonly LogEntry[] => recent,
}

/** Turns any thrown value into something safe and readable to log. */
export function describeError(error: unknown): Record<string, unknown> {
  if (error instanceof Error) return { name: error.name, message: error.message, stack: error.stack }
  return { value: String(error) }
}
