import path from "node:path";
import { defineConfig } from "vitest/config";
import { testDatabaseUrl } from "./tests/support/reset-test-db.ts";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: ["tests/support/vitest-global-setup.ts"],
    // Code under test reads DATABASE_URL: point it at the test database.
    env: { DATABASE_URL: testDatabaseUrl() },
    // Integration files share one database.
    fileParallelism: false,
  },
});
