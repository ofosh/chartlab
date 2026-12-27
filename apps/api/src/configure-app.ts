import type { INestApplication } from '@nestjs/common';
import helmet from 'helmet';

/** HTTP setup shared by main.ts and the integration tests, so both run the same app. */
export function configureApp(app: INestApplication, webOrigin: string): void {
  app.setGlobalPrefix('api/v1');
  app.use(helmet());
  app.enableCors({ origin: webOrigin, credentials: true });
  app.enableShutdownHooks();
}
