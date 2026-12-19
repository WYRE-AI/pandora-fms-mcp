const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 } as const;
type LogLevel = keyof typeof LEVELS;

/** Read the configured log level from the environment. */
function getConfiguredLevel(): LogLevel {
  const env = (process.env.LOG_LEVEL || "info").toLowerCase();
  if (env in LEVELS) return env as LogLevel;
  return "info";
}

/** Format a timestamped log message and optional structured context. */
function formatMessage(level: LogLevel, message: string, context?: unknown): string {
  const timestamp = new Date().toISOString();
  const prefix = `${timestamp} [${level.toUpperCase()}]`;
  if (context !== undefined) {
    let contextStr: string;
    try {
      contextStr = JSON.stringify(context);
    } catch {
      contextStr = String(context);
    }
    return `${prefix} ${message} ${contextStr}`;
  }
  return `${prefix} ${message}`;
}

/** Emit a log message at the configured level. */
function log(level: LogLevel, message: string, context?: unknown): void {
  if (LEVELS[level] < LEVELS[getConfiguredLevel()]) return;
  console.error(formatMessage(level, message, context));
}

export const logger = {
  /** Emit a debug log message. */
  debug: (message: string, context?: unknown) => log("debug", message, context),
  /** Emit an info log message. */
  info: (message: string, context?: unknown) => log("info", message, context),
  /** Emit a warning log message. */
  warn: (message: string, context?: unknown) => log("warn", message, context),
  /** Emit an error log message. */
  error: (message: string, context?: unknown) => log("error", message, context),
};
