import { describe, expect, it } from 'vitest';
import { validateEnv } from './env.js';

const valid = {
  WEB_ORIGIN: 'http://localhost:3000',
  DATABASE_URL: 'postgresql://user:s3cret@localhost:5432/chartlab',
};

describe('validateEnv', () => {
  it('applies defaults and converts the port to a number', () => {
    expect(validateEnv(valid)).toMatchObject({ NODE_ENV: 'development', API_PORT: 4000 });
    expect(validateEnv({ ...valid, API_PORT: '4100' }).API_PORT).toBe(4100);
  });

  it('names a missing variable', () => {
    expect(() => validateEnv({ WEB_ORIGIN: valid.WEB_ORIGIN })).toThrow(/DATABASE_URL/);
  });

  it('rejects a non-PostgreSQL URL without revealing it', () => {
    const run = () => validateEnv({ ...valid, DATABASE_URL: 'mysql://user:s3cret@localhost/db' });
    expect(run).toThrow(/DATABASE_URL/);
    expect(run).not.toThrow(/s3cret/);
  });
});
