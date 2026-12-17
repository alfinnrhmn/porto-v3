// JSON logs (PRD BE-08). Personal data never goes into a log line: the redaction list is a safety net,
// callers must not pass email addresses or message text in the first place.
import pino from 'pino';
import { getConfig } from './config.ts';

let root: pino.Logger | undefined;

export function logger(): pino.Logger {
  return (root ??= pino({
    level: getConfig().logLevel,
    base: { service: 'portfolio' },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: {
      paths: [
        'email',
        'message',
        'name',
        'ip',
        '*.email',
        '*.message',
        '*.name',
        '*.ip',
        'req.headers',
      ],
      censor: '[redacted]',
    },
  }));
}

/** For tests only: replaces the root logger (e.g. with one writing to an array). */
export function setLoggerForTests(l: pino.Logger | undefined): void {
  root = l;
}
