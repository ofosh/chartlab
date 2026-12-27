# Architecture

ChartLab is a modular monolith in a pnpm workspace: one Next.js web app, one NestJS API and one PostgreSQL database.

```
Browser -> apps/web (Next.js, port 3000)
Browser -> apps/api (NestJS, port 4000, /api/v1) -> PostgreSQL (port 5432)
```

In Phase 1 the web app does not call the API yet. The API owns authentication, permissions, entitlements, alerts and market-data access as they are added. The browser never decides whether a user has paid.

## Decisions

| Decision                                                              | Reason                                                                                        |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Keep the supplied folder scaffold where it differs from the blueprint | Examples: `prisma/` at the root, and API modules directly in `src/`                           |
| pnpm instead of the scaffold's npm workspaces                         | The blueprint asks for it. Turborepo is left out until builds are slow                        |
| Prisma 7.10.1, pinned                                                 | Prisma 8 needs Node 24.11 or later and changes the workflow. The client package is still on 7 |
| TypeScript 5.9                                                        | The lint tools do not support TypeScript 7                                                    |
| ESLint 9                                                              | A conservative choice while Next.js lint plugins move to ESLint 10                            |
| Embedded PostgreSQL for development                                   | Works without Docker. It is a beta package and is never used in production                    |
| Only market-directory tables in the first migration                   | User tables should be reviewed with the Phase 2 login design                                  |
| Redis, WebSockets and the worker app are not installed                | Nothing uses them yet. They arrive with live data (Phase 3) and alerts (Phase 5)              |

## Market data rules

- Every candle series carries a status: `real-time`, `delayed` or `simulated`. The interface always shows it.
- Simulated candles come from `apps/web/src/lib/simulated-candles.ts` and end on a fixed date in the past.
- No provider is chosen. Before one is connected, get written permission for commercial display and redistribution.
- Timestamps are UTC everywhere. Convert them only for display.
