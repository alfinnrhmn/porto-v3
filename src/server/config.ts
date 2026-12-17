// Configuration comes from the environment only and is validated once (PRD BE-09).
// The site has no database and sends no email: the contact form hands the message to Gmail in the
// visitor's browser, so there are no secrets to configure.
import { z } from 'astro/zod';

const schema = z.object({
  APP_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
});

export type Config = {
  appEnv: 'development' | 'test' | 'production';
  logLevel: z.infer<typeof schema>['LOG_LEVEL'];
};

export class ConfigError extends Error {}

/** Parses and validates; throws `ConfigError` listing every problem (never the values). */
export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const parsed = schema.safeParse(env);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
    throw new ConfigError(`Invalid configuration: ${problems.join('; ')}`);
  }
  return { appEnv: parsed.data.APP_ENV, logLevel: parsed.data.LOG_LEVEL };
}

let cached: Config | undefined;
export function getConfig(): Config {
  return (cached ??= loadConfig());
}
