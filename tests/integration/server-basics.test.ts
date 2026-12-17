import { describe, expect, it } from 'vitest';
import { ConfigError, loadConfig } from '../../src/server/config.ts';
import { uuidv7 } from '../../src/server/uuid.ts';

describe('configuration (BE-09)', () => {
  it('runs on safe defaults and needs no secrets, even in production', () => {
    expect(loadConfig({})).toEqual({ appEnv: 'development', logLevel: 'info' });
    expect(loadConfig({ APP_ENV: 'production' })).toEqual({
      appEnv: 'production',
      logLevel: 'info',
    });
  });

  it('rejects malformed values and names the key without echoing the value', () => {
    const attempt = () => loadConfig({ APP_ENV: 'staging-secret-value' });
    expect(attempt).toThrow(ConfigError);
    expect(attempt).toThrow(/APP_ENV/);
    try {
      attempt();
    } catch (e) {
      expect((e as Error).message).not.toContain('staging-secret-value');
    }
  });
});

describe('ids', () => {
  it('uuid v7 has the right shape and sorts by time', () => {
    const a = uuidv7(1_700_000_000_000);
    const b = uuidv7(1_700_000_000_001);
    expect(a).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(a.slice(0, 13) < b.slice(0, 13)).toBe(true);
  });
});
