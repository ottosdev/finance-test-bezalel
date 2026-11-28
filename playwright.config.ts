import { defineConfig, devices } from "@playwright/test";
import { testDatabaseUrl } from "./tests/support/reset-test-db.ts";

const port = 3100;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "tests",
  testMatch: ["e2e/**/*.spec.ts", "smoke/**/*.spec.ts"],
  globalSetup: "./tests/support/playwright-global-setup.ts",
  // Flows share one database.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Production build + start on its own port and folder; never `next dev`.
  webServer: {
    command: `pnpm exec next build && pnpm exec next start --port ${port} --hostname 127.0.0.1`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 240_000,
    // The app under test talks only to the test database.
    env: { DATABASE_URL: testDatabaseUrl(), NEXT_DIST_DIR: ".next-e2e" },
  },
});
