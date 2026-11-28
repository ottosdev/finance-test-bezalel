import postgres from "postgres";
import { describe, expect, it } from "vitest";

// T-01 proof: Vitest runs and reaches the test database.
describe("smoke", () => {
  it("connects to the test database", async () => {
    const sql = postgres(process.env.DATABASE_URL!, { max: 1 });
    try {
      const [{ db }] = await sql<{ db: string }[]>`select current_database() as db`;
      expect(db).toBe("finance_test");
    } finally {
      await sql.end();
    }
  });
});
