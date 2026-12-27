/** GET /api/v1/health */
export interface LivenessResponse {
  status: 'ok';
  service: 'chartlab-api';
  /** UTC, ISO 8601 */
  timestamp: string;
}

/** GET /api/v1/health/ready */
export interface ReadinessResponse {
  status: 'ok' | 'error';
  checks: { database: 'up' | 'down' };
  /** UTC, ISO 8601 */
  timestamp: string;
}
