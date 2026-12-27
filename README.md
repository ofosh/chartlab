# ChartLab

**Beyond the Chart.** Charting and market analysis for forex, gold, crypto, indices and commodities.

Status: Phase 1, project foundation. All prices are simulated and labelled as such.

## Requirements

- Node.js 24
- pnpm 12: `npm install --global pnpm@12.30.1`

You do not need Docker or a PostgreSQL installation.

## First-time setup

Run everything from this folder. In PowerShell:

```powershell
pnpm install
Copy-Item .env.example .env
pnpm db:generate
```

Start the database and leave it running in its own terminal:

```powershell
pnpm db:start
```

In a second terminal, create the tables and start both apps:

```powershell
pnpm db:deploy
pnpm dev
```

| Address                                   | What it is                      |
| ----------------------------------------- | ------------------------------- |
| http://localhost:3000                     | Homepage                        |
| http://localhost:3000/terminal/XAUUSD     | Trading terminal                |
| http://localhost:4000/api/v1/health       | Is the API running?             |
| http://localhost:4000/api/v1/health/ready | Can the API reach the database? |

If you prefer Docker, run `docker compose up -d` instead of `pnpm db:start`.

## Commands

| Command                           | Purpose                                                             |
| --------------------------------- | ------------------------------------------------------------------- |
| `pnpm dev`                        | Run the web app and API with reload                                 |
| `pnpm build`                      | Production build of everything                                      |
| `pnpm lint`, `typecheck`, `test`  | Checks. Run `pnpm build:packages` and `pnpm db:generate` once first |
| `pnpm db:migrate --name <change>` | Create a migration after editing the Prisma schema                  |
| `pnpm db:deploy`                  | Apply existing migrations                                           |
| `pnpm db:studio`                  | Browse the database                                                 |
| `pnpm format`                     | Format all files                                                    |

## Layout

- `apps/web`: Next.js site and trading terminal
- `apps/api`: NestJS API
- `packages/types`: types shared by the web app and the API
- `packages/config`: shared TypeScript and ESLint settings
- `packages/ui`: empty until a second app needs the same components
- `prisma`: database schema and migrations
- `scripts`: development scripts
- `docs`: [architecture and decisions](docs/architecture/README.md), [API](docs/api/README.md), [design](docs/design/README.md)

Never commit `.env`. Add new variable names to `.env.example` with placeholder values.
