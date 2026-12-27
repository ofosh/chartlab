import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './configure-app.js';
import type { Env } from './config/env.js';

const app = await NestFactory.create(AppModule);
const config = app.get<ConfigService<Env, true>>(ConfigService);

configureApp(app, config.get('WEB_ORIGIN', { infer: true }));

const port = config.get('API_PORT', { infer: true });
await app.listen(port);
new Logger('Bootstrap').log(`API listening on http://localhost:${port}/api/v1`);
