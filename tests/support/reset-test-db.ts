import { existsSync } from "node:fs";
import path from "node:path";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";

/** Loads .env (if present) and returns the test database URL. */
export function testDatabaseUrl(): string {
  if (existsSync(".env")) process.loadEnvFile(".env");
  const url = process.env.TEST_DATABASE_URL;
  if (!url) throw new Error("TEST_DATABASE_URL is not set (see .env.example).");
  return url;
}

/**
 * Wipes the test database and applies every migration in ./drizzle.
 * Runs once before each Vitest and Playwright round.
 */
export async function resetTestDb(): Promise<void> {
  const url = testDatabaseUrl();
  const sql = postgres(url, { max: 1, onnotice: () => {} });
  try {
    const [{ db }] = await sql<{ db: string }[]>`select current_database() as db`;
    if (!db.endsWith("_test")) {
      throw new Error(`Refusing to reset "${db}": not a test database.`);
    }
    await sql.unsafe(
      "drop schema if exists drizzle cascade; drop schema public cascade; create schema public;",
    );
    const migrationsFolder = path.resolve("drizzle");
    if (existsSync(path.join(migrationsFolder, "meta", "_journal.json"))) {
      await migrate(drizzle(sql), { migrationsFolder });
    }
  } finally {
    await sql.end();
  }
}
