// Runs a local PostgreSQL for development without Docker or a system install.
// Data is kept in .data/postgres. Press Ctrl+C to stop.
import 'dotenv/config';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import EmbeddedPostgres from 'embedded-postgres';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Copy .env.example to .env first.');
  process.exit(1);
}

const url = new URL(process.env.DATABASE_URL);
if (!['localhost', '127.0.0.1'].includes(url.hostname)) {
  console.error(
    'DATABASE_URL does not point to localhost, so there is no local database to start.',
  );
  process.exit(1);
}

const databaseDir = resolve(import.meta.dirname, '../.data/postgres');
const database = decodeURIComponent(url.pathname.slice(1));
const port = Number(url.port || 5432);

const pg = new EmbeddedPostgres({
  databaseDir,
  port,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  persistent: true,
  initdbFlags: ['--encoding=UTF8', '--locale=C'],
  postgresFlags: ['-c', 'listen_addresses=localhost'],
  onLog: (message) => console.log(String(message).trimEnd()),
  onError: (message) => console.error(String(message ?? '').trimEnd()),
});

try {
  if (!existsSync(resolve(databaseDir, 'PG_VERSION'))) await pg.initialise();
  await pg.start();

  const client = pg.getPgClient();
  await client.connect();
  const found = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [database]);
  await client.end();
  if (found.rowCount === 0) await pg.createDatabase(database);

  console.log(
    `\nPostgreSQL is ready on localhost:${port} (database "${database}"). Ctrl+C stops it.`,
  );
} catch (error) {
  console.error('\nPostgreSQL could not start:', error ?? 'see the log above');
  console.error(`Check that nothing else is using port ${port}.`);
  process.exit(1);
}
