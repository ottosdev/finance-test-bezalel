---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-04]
tasks_open: []
verdict: approved
---

# Handoff 11 · desenvolvedor → orquestrador

## O que foi feito
- Ajustes de T-01 e T-02, conforme as respostas de 2026-11-27 (request.md, "Mensagens posteriores", respostas 1 a 4 aos handoffs 09 e 10):
  - T-02: coluna `position` (inteiro, obrigatório, único) em `categories`, já em `drizzle/0000_base.sql`, que foi gerado de novo. A semente preenche de 1 a 16 na ordem da tabela 3.2 (categories-001). O banco de desenvolvimento estava sem lançamentos, foi recriado e migrado. T-14 ordena por `position`.
  - T-01: o Playwright sobe o app com `next build` + `next start` na porta 3100, nunca com `next dev`. O build vai para `.next-e2e` (`distDir` por `NEXT_DIST_DIR` em `next.config.ts`), separado do `.next` do `next dev` do usuário. Nenhum processo do usuário foi parado nem tocado.
  - Ficam o `postgres.js` e o `agentRules: false`.
  - `bezalel/stack.md` voltou a ser exatamente o arquivo do último commit.
- T-04: [src/lib/money.ts](../../../../src/lib/money.ts) com `parseMoney` (texto → centavos ou `VL-01` a `VL-04`, sem arredondar, formato do PL-01), `formatCents` (123456 → "R$ 1.234,56"), `isMoneyInputChar` (caracteres que entram ao digitar, para T-18) e `MAX_AMOUNT_CENTS`. O módulo devolve só o id do erro; os textos ficam no catálogo de T-08 (decisão 0018).

## Arquivos alterados
- `src/db/schema.ts`, `drizzle/0000_base.sql`, `drizzle/0001_seed_categories.sql`, `drizzle/meta/*` (changed, T-02)
- `playwright.config.ts`, `next.config.ts`, `.gitignore` (`/.next-e2e/`) (changed, T-01)
- `tsconfig.json` (changed, T-01): o `next build` incluiu `.next-e2e/types` e reformatou o arquivo, sem mudar nenhuma opção. Nas rodadas seguintes, o arquivo não mudou.
- `src/lib/money.ts` (new, T-04)
- `bezalel/stack.md`: revertido, sem diferença com o commit.

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm db:migrate` (finance_dev recriado) | 16 categorias, `position` de 1 a 16 na ordem da 3.2 | ajuste de T-02 |
| sondagem do módulo (script na área temporária, não é teste) | os 22 exemplos de T-05 e do PL-01 dão o resultado do plano | T-04 |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` | passou 14 / falhou 0 | T-03 (qa) e smoke continuam verdes |
| `pnpm test:e2e` | passou 1 / falhou 0, com build + start na 3100 | ajuste de T-01 |
| `NEXT_DIST_DIR=.next-e2e pnpm build` | ok | nada quebrou |

## Riscos
- "10," (vírgula sem centavos) e um valor com espaço nas pontas dão VL-01, porque o PL-01 diz "qualquer outro formato". [inferred] (do PL-01)
- `formatCents` só aceita inteiros ≥ 0: o RL-01 diz que o valor é sempre positivo, e a spec não define formato para negativo. [inferred] (de RL-01)
- Cada `pnpm test:e2e` faz um build de produção, então a rodada leva alguns segundos a mais.

## Veredito
- approved: T-04 pronto, os ajustes de T-01 e T-02 aplicados como o usuário respondeu, e todas as verificações verdes.
