---
demand: 0006-filter-person-view
from: developer
to: orchestrator
mode: build
created: 2026-11-28
updated: 2026-11-28
tasks_done: [T-01]
tasks_open: []
verdict: approved
---

# Handoff 08 · desenvolvedor → orquestrador

## O que foi feito
- T-01: [src/domain/transactions/person-view.ts](../../../../src/domain/transactions/person-view.ts), módulo puro, sem tela nem banco, no padrão de src/domain/transactions/ (decisão 0018). Ele traz:
  - as três visões na ordem "Otto", "Luana", "Casal" (P2), com os rótulos copiados de spec.md, "Mensagens e textos";
  - `parsePersonView`: sem parâmetro, com valor desconhecido (`joao`) ou com o parâmetro repetido, a visão é "Casal", sem erro (AC-09, AC-14, resposta 2 do plano);
  - `viewResponsible` e `viewIncludes`: Otto e Luana aceitam só o próprio responsável, e "Casal" aceita os dois (RL-08, AC-01 a AC-03);
  - `viewAfterRegister`: depois de gravar, a lista volta na mesma visão se o responsável está nela, senão em "Casal" (AC-10, AC-11, AC-12, AC-15);
  - `monthListHref(mês, visão, registrado?)`: em "Casal" o endereço não tem `visao`, e `registrado` é opcional (TRA-R06). Esse endereço também serve ao "Voltar" (resposta 1 do plano, decisão 0019).
- Os nomes dos parâmetros ficam em constantes (`visao` e `registrado`), para T-05 e T-06 usarem.

## O que não foi feito
- A outra metade do "Pronto quando" é "os testes da T-02 passam". A T-02 é do qa e vem depois. Conferi o comportamento com um teste descartável no scratchpad, fora do projeto: 9 checagens, todas passaram. Esse teste não é de aceite e não foi gravado em tests/.

## Arquivos alterados
- `src/domain/transactions/person-view.ts` (new, T-01)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm typecheck` | sem erros | T-01 compila |
| `pnpm test` | 137 passaram, 0 falharam | nada quebrou |
| `NEXT_DIST_DIR=.next-e2e pnpm build` | ok | nada quebrou (build próprio, sem tocar no `next dev` do usuário) |
| `pnpm test:e2e` | 73 passaram, 0 falharam | nada quebrou |
| teste descartável no scratchpad (vitest) | 1 passou | ordem e rótulos, "Casal" por padrão, visão de volta, endereços |
- Sem lint (stack.md, "Comandos").

## Riscos
- `parsePersonView` só aceita `otto` e `luana` em minúsculas. `?visao=Otto` abre em "Casal", como qualquer valor que não existe (resposta 2 do plano). [inferred] (decisão 0019, que fixa os valores em minúsculas)

## Verdict
- approved: T-01 feito, typecheck, testes, build e e2e verdes. A confirmação final pelos testes da T-02 fica com o qa.
