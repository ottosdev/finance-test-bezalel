---
name: e2e-isolated-runs
description: How to run this app for tests or probes without touching the user's `next dev`, and how to write Playwright flows that do not break when the real date changes. Load before running `pnpm test:e2e`, before starting the app for a probe, or before writing or reviewing a test in tests/e2e/.
---

# Isolated app runs and clock-safe flows

## Running the app
1. Never stop, restart or reuse the user's `next dev` (port 3000, folder `.next`). If one is running, leave it. (bezalel/stack.md, "Restrições em detalhe")
2. For the Playwright suite, just run `pnpm test:e2e`. playwright.config.ts already builds with `NEXT_DIST_DIR=.next-e2e`, starts on 127.0.0.1:3100 against the test database, and sets `reuseExistingServer: false`.
3. To check that the build passes, run `NEXT_DIST_DIR=.next-e2e pnpm build`, never plain `pnpm build`.
4. For a manual probe (curl, a script in `evals/`), start `next start` from the `.next-e2e` build:
   - bind it to `--hostname 127.0.0.1`;
   - pick a port that is not 3000 or 3100 (past runs used 3102, 3150 and 3160);
   - before starting, check with `lsof` that the port is free;
   - point `DATABASE_URL` at the test database (`testDatabaseUrl()` in tests/support/reset-test-db.ts), never at finance_dev.
5. When you are done, stop every server you started. Confirm with `lsof` that its port is free, and that the test database has no rows left from your probe.
6. In the handoff, record the port you used and say that the user's `next dev` was not touched.

## Writing flows that survive the calendar
7. The server uses the real clock. There is no test hook (bezalel/work/0001-register-transaction/plan.md, "Hora nos testes"). Never hard-code the current month or today in an expected URL, title or row count.
8. Get "today" and the current month from tests/e2e/helpers.ts: `todayIsoBrasilia()`, `monthKey()`, `monthTitle()`, `addDaysIso()`. Follow tests/e2e/prototype-behaviours.spec.ts:42 and tests/e2e/person-view.spec.ts:365.
9. When a check needs rows seeded on fixed dates (for example the spec's November 2026 data), open that month directly (`/lancamentos/2026-11`). Do not reach it through `/`. Only check those rows on `/` when the current month is that month.
10. Pin fixed dates and exact times in the unit and integration tests, passing the instant as a parameter. In flows, only the browser clock may be fixed (tests/e2e/register.spec.ts, AC-04; tests/e2e/validation.spec.ts, AC-30).
11. Seed "already existing" rows straight into the test database with `existing()` and `clearTransactions()` from tests/e2e/helpers.ts. Never seed them through the UI.
12. If a flow could still change result around midnight in Brasília, write that down as a risk in the handoff.
