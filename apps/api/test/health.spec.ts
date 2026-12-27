import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { configureApp } from '../src/configure-app.js';
import { PrismaService } from '../src/database/prisma.service.js';
import { HealthController } from '../src/health/health.controller.js';

const WEB_ORIGIN = 'http://localhost:3000';

describe('health endpoints', () => {
  const queryRaw = vi.fn();
  let app: INestApplication;

  beforeEach(async () => {
    queryRaw.mockReset();
    const module = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: PrismaService, useValue: { $queryRaw: queryRaw } }],
    }).compile();
    app = module.createNestApplication({ logger: false });
    configureApp(app, WEB_ORIGIN);
    await app.init();
  });

  afterEach(() => app.close());

  it('reports liveness without using the database', async () => {
    const response = await request(app.getHttpServer()).get('/api/v1/health').expect(200);
    expect(response.body).toMatchObject({ status: 'ok', service: 'chartlab-api' });
    expect(queryRaw).not.toHaveBeenCalled();
  });

  it('reports ready when the database answers', async () => {
    queryRaw.mockResolvedValue([{ '?column?': 1 }]);
    const response = await request(app.getHttpServer()).get('/api/v1/health/ready').expect(200);
    expect(response.body).toMatchObject({ status: 'ok', checks: { database: 'up' } });
  });

  it('returns 503 without leaking details when the database is down', async () => {
    queryRaw.mockRejectedValue(new Error('connect ECONNREFUSED db.internal'));
    const response = await request(app.getHttpServer()).get('/api/v1/health/ready').expect(503);
    expect(response.body).toMatchObject({ status: 'error', checks: { database: 'down' } });
    expect(response.text).not.toContain('db.internal');
  });

  it('allows only the configured web origin', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/health')
      .set('Origin', 'https://other.example');
    expect(response.headers['access-control-allow-origin']).toBe(WEB_ORIGIN);
  });
});
