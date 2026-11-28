---
demand: 0006-filter-person-view
from: developer
to: orchestrator
mode: build
created: 2026-11-28
updated: 2026-11-28
tasks_done: [T-03]
tasks_open: []
verdict: approved
---

# Handoff 10 · desenvolvedor → orquestrador

## O que foi feito
- T-03: [src/server/transactions/list-month.ts](../../../../src/server/transactions/list-month.ts) (AC-01, AC-02, AC-03, AC-05, AC-08). `listMonthTransactions(mês, visão?)` ganhou o segundo parâmetro, uma `PersonView` do módulo da T-01:
  - "Otto" e "Luana" filtram pelo responsável (`viewResponsible`, RL-08), no servidor (decisão 0019);
  - "Casal" não filtra. É também o padrão quando a visão não é passada (AC-09), então a página do mês, que é da T-05, continua chamando com um argumento só e sem mudança;
  - o intervalo do mês (`monthRange`) e a ordem da decisão 0007 (data, momento do registro, id) não mudaram.

## O que não foi feito
- A outra metade do "Pronto quando" é "os testes da T-04 passam". A T-04 é do qa e vem depois. Conferi com um teste descartável no scratchpad, fora do projeto e contra o banco de testes: Otto, Luana e Casal em novembro com a ordem certa, a chamada sem visão igual a "Casal", outubro em "Otto" com só a linha de outubro e outubro em "Luana" vazio. 1 teste, que passou. Não é teste de aceite e não foi gravado em tests/.

## Arquivos alterados
- `src/server/transactions/list-month.ts` (changed, T-03)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm typecheck` | sem erros | T-03 compila |
| `pnpm test` | 157 passaram, 0 falharam | nada quebrou (os testes da 0001 chamam sem visão = "Casal") |
| teste descartável no scratchpad (vitest, banco de testes) | 1 passou | filtro, mês e ordem |
| `NEXT_DIST_DIR=.next-e2e pnpm build` | ok | nada quebrou, sem tocar no `next dev` do usuário |
| `pnpm test:e2e` | 73 passaram, 0 falharam | nada quebrou |
- Sem lint (stack.md, "Comandos").

## Riscos
- Enquanto a T-05 não entra, a tela não passa a visão e mostra sempre "Casal". É o esperado nesta etapa. [inferred] (src/app/lancamentos/[mes]/page.tsx, linha 16)

## Verdict
- approved: T-03 feita. Typecheck, testes, build e e2e estão verdes. A prova final pelos testes da T-04 fica com o qa.
