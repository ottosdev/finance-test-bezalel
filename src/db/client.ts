import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

type Db = ReturnType<typeof drizzle<typeof schema>>;

// One client per process, kept across dev hot reloads.
const globalForDb = globalThis as unknown as { db?: Db };

function createDb(): Db {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (see .env.example).");
  return drizzle(postgres(url), { schema });
}

export function getDb(): Db {
  globalForDb.db ??= createDb();
  return globalForDb.db;
}
