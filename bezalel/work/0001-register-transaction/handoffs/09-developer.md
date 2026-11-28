---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-01, T-02]
tasks_open: []
verdict: warning
---

# Handoff 09 · desenvolvedor → orquestrador

## O que foi feito
- T-01: projeto Next.js 16 (App Router, TypeScript 5.9) na raiz, código em `src/`, pnpm, Tailwind 4, `components.json` do shadcn/ui, Drizzle, Vitest e Playwright. Docker com dois PostgreSQL 17 locais, sem senha (trust, só 127.0.0.1): `db` (finance_dev, porta 55432) e `db-test` (finance_test, porta 55433, em memória). O banco de testes é limpo e migrado antes de cada rodada do Vitest e do Playwright ([tests/support/reset-test-db.ts](../../../../tests/support/reset-test-db.ts)). As portas 5432, 5433 e 3000 já estavam ocupadas nesta máquina.
- T-02: [src/db/schema.ts](../../../../src/db/schema.ts) e migrations `drizzle/0000_base.sql` e `drizzle/0001_seed_categories.sql`, com as 16 categorias da tabela 3.2, todas ativas, e as restrições da decisão 0017: valor > 0, categoria existente, enums de tipo, forma e responsável, e receita sem forma de pagamento.
- stack.md: só as linhas Instalar, Rodar e Testar de "Comandos", agora `[confirmed]` (package.json).

## Arquivos alterados
- Do plano (T-01): `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `components.json`, `drizzle.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `docker-compose.yml`, `.env.example` (new).
- Do plano (T-02): `src/db/schema.ts`, `src/db/client.ts`, `drizzle/0000_base.sql`, `drizzle/0001_seed_categories.sql` (new).
- Consequência direta (new): `drizzle/meta/*` (journal do migrator, T-02); `pnpm-workspace.yaml` (o pnpm 11 exige liberar o build do esbuild, T-01); `.gitignore` (não commitar `node_modules` nem `.env`, T-01); `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, mínimos para "a página vazia abre", que T-16 e T-17 substituem (T-01); `tests/support/*` (limpeza do banco de testes, T-01); `tests/smoke/db.test.ts` e `tests/smoke/app.spec.ts` (testes vazios do "Pronto quando", não são testes de aceite, T-01).
- `bezalel/stack.md` (changed, só "Comandos").

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm install` | ok | T-01 instala |
| `pnpm db:up` | 2 contêineres healthy | o banco sobe no Docker |
| `pnpm db:migrate` (finance_dev vazio) | aplicada; 12 despesa + 4 receita, todas ativas | T-02 |
| inserts via psql | valor 0 e -1000, `DES-XXX`, receita com Pix, responsável e forma fora da lista: recusados | T-02 |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` | 1 passou; linha inserida antes some (0 lançamentos, 16 categorias) | Vitest contra o banco de testes limpo |
| `pnpm test:e2e` | 1 passou | página vazia abre; Playwright com o banco de testes |
| `pnpm build` | ok | nada quebrou |
- Não há lint: stack.md não tem ESLint, e o Next 16 não tem mais `next lint`.

## Perguntas em aberto
1. T-14 pede as categorias "na ordem da tabela 3.2", mas a 0017 não tem coluna de ordem, e o código não segue essa ordem. Sugestão: acrescentar `position` à tabela de categorias agora em `0000_base.sql` (ainda não há dados).
2. O Drizzle precisa de um driver, e stack.md e o plano não citam nenhum. Instalei `postgres` (postgres.js). Sugestão: manter e revisar quando for usar o Neon.
3. O `next dev` do Next 16 cria `AGENTS.md` na raiz, e isso fere o contrato da `bezalel/`. Desliguei com `agentRules: false` em `next.config.ts`. Sugestão: manter.

## Riscos
- Os enums guardam códigos em inglês (`income/expense`, `cash/debit/pix`, `otto/luana`). Os rótulos da spec ficam com T-08 e T-18. [inferred] (da 0017, que fixa os valores, não a grafia)
- O `.env` local foi criado a partir do `.env.example`; ele não tem segredo e está no `.gitignore`.
- "Banco de dados" em stack.md ainda não cita o Docker; essa atualização está listada no plano.

## Veredito
- warning: T-01 e T-02 prontos, com todas as verificações verdes; a pergunta 1 precisa de resposta antes da T-14, e as perguntas 2 e 3 precisam do OK do usuário.
