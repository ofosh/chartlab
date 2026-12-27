import { Controller, Get, Header, HttpException, HttpStatus, Logger } from '@nestjs/common';
import type { LivenessResponse, ReadinessResponse } from '@chartlab/types';
import { PrismaService } from '../database/prisma.service.js';

@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(private readonly prisma: PrismaService) {}

  /** Is the process running? Does not touch the database. */
  @Get()
  @Header('Cache-Control', 'no-store')
  live(): LivenessResponse {
    return { status: 'ok', service: 'chartlab-api', timestamp: new Date().toISOString() };
  }

  /** Can the API serve requests? Returns 503 when the database is unreachable. */
  @Get('ready')
  @Header('Cache-Control', 'no-store')
  async ready(): Promise<ReadinessResponse> {
    const timestamp = new Date().toISOString();
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'ok', checks: { database: 'up' }, timestamp };
    } catch (error) {
      // Details go to the log only: the response is public.
      this.logger.error('Database check failed', error instanceof Error ? error.stack : error);
      const body: ReadinessResponse = { status: 'error', checks: { database: 'down' }, timestamp };
      throw new HttpException(body, HttpStatus.SERVICE_UNAVAILABLE);
    }
  }
}
