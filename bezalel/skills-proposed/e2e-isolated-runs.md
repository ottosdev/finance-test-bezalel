---
name: e2e-isolated-runs
status: approved
proposed: 2026-11-28
decided_on: 2026-11-28
seen_in: [0001-register-transaction, 0006-filter-person-view]
---

# Skill proposal · e2e-isolated-runs

## Why
Nas duas demandas com código, cada developer, qa e evaluator subiu o app por conta própria, com build em `.next-e2e`, `next start` numa porta própria e o banco de testes, sem tocar no `next dev` do usuário na 3000, e conferiu à mão que a porta ficou livre. Na primeira vez isso custou uma rodada: o `pnpm test:e2e` não rodou porque um `next dev` segurava a trava do Next 16. Nas duas demandas também apareceram testes de fluxo presos ao relógio real (mês fixo "2026-11", meia-noite de Brasília), e a mesma correção foi feita de novo: comparar com `monthKey(todayIsoBrasilia())`. [confirmed] (0001: handoffs 10, 11, 24, 27; 0006: handoffs 14, 15, 18, 20)

## Evidence
- 0001-register-transaction: o `pnpm test:e2e` foi bloqueado por um `next dev` aberto, e a pergunta foi feita ao usuário (`handoffs/10-qa.md`, linhas 22 e 39). A correção foi build em `.next-e2e` + `next start` na 3100 (`handoffs/11-developer.md`, linha 18). A frase "O `next dev` do usuário não foi parado nem tocado" se repete do `handoffs/12-qa.md` ao `handoffs/29-qa.md`. O evaluator usou a 3150 e conferiu com `lsof` (`handoffs/27-evaluator.md`, `handoffs/30-evaluator.md`).
- 0006-filter-person-view: a mesma checagem `NEXT_DIST_DIR=.next-e2e pnpm build` aparece em todos os handoffs de build e de teste (`handoffs/08-developer.md` a `handoffs/13-qa.md`). O qa usou a 3102 e conferiu com `lsof` (`handoffs/14-qa.md`, linhas 30 e 36), e o evaluator usou a 3160 (`handoffs/15-evaluator.md`, linha 24).
- Relógio, 0001: a regra das datas fixas aparece no plano (`plan.md`, "Riscos", "Hora nos testes"), com o risco da meia-noite (`handoffs/24-qa.md`, linha 41). O padrão certo já estava em `tests/e2e/prototype-behaviours.spec.ts:42`.
- Relógio, 0006: AC-09 e AC-14 fixavam `/lancamentos/2026-11` e falhariam a partir de 01/12/2026 (`handoffs/18-reviewer.md`, T-01). Foram corrigidos com `monthKey(todayIsoBrasilia())` (`handoffs/20-qa.md`, linha 16). O R1 tinha o mesmo problema (`handoffs/20-qa.md`, P1).

## Who uses it
- developer, qa e evaluator: sempre que vão rodar `pnpm test:e2e`, subir o app para uma sondagem ou escrever um teste em `tests/e2e/`.
- reviewer: ao ler testes de fluxo que dependem do mês atual.

## Overlaps
- `bezalel/stack.md`, "Comandos" e "Restrições em detalhe": já diz que o Playwright usa next build em `.next-e2e` + next start na 3100, nunca `next dev`, e que o `next dev` do usuário nunca é parado. A skill não muda essa regra. Ela só diz como aplicá-la nas sondagens à mão e acrescenta a regra do relógio.
- bezalel-core: nenhuma.

<!-- SKILL.md starts below this line -->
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
<!-- SKILL.md ends above this line -->
