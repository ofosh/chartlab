# API

Base path: `/api/v1`. Local address: `http://localhost:4000/api/v1`. Response types are in `packages/types`.

## GET /health

Reports that the process is running. It does not touch the database.

```json
{ "status": "ok", "service": "chartlab-api", "timestamp": "2026-01-01T00:00:00.000Z" }
```

## GET /health/ready

Reports whether the API can reach PostgreSQL. Returns `200`, or `503` when the database is down.

```json
{ "status": "ok", "checks": { "database": "up" }, "timestamp": "2026-01-01T00:00:00.000Z" }
```

Failure details are written to the API log, not to the response.
