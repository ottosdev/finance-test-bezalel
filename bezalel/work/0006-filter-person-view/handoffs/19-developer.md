---
demand: 0006-filter-person-view
from: developer
to: qa
mode: fix
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: warning
---

# Handoff 19 · developer → qa

## O que foi feito
- C-01 (handoff 18; request.md, "Mensagens posteriores", 2026-11-28): a regra do endereço com `visao` agora está num lugar só. Nova `viewHref(path, view, registeredId?)` em [person-view.ts](../../../../src/domain/transactions/person-view.ts):57-68; `monthListHref` (:70-83) chama `viewHref`. Em [month-list.tsx](../../../../src/components/month-list.tsx), `formHref` foi removida e "Nova despesa" / "Nova receita" (:100, :105) usam `viewHref`. Imports `VIEW_PARAM` e `viewResponsible` saíram de month-list.tsx. Endereços iguais aos de antes: "Casal" sem parâmetro, `?visao=otto` / `?visao=luana`. [confirmed] (leitura do código; URLSearchParams não muda "otto" nem "luana")
- C-02: removida a `personViewLabel` (era person-view.ts:27-30). Escolhi remover, e não usar na tela: a tela já mostra `option.label` de `PERSON_VIEWS` (month-list.tsx:130), e a T-01 do plano não pede uma função de rótulo. [confirmed] (plan.md, T-01; Grep sem uso em src/)
- Nenhum texto mudou.

## Arquivos alterados
- `src/domain/transactions/person-view.ts` (alterado, T-01)
- `src/components/month-list.tsx` (alterado, T-05)

## Checagens
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm typecheck` | falhou, 1 erro, só em tests/unit/person-view.test.ts:6 (importa `personViewLabel`) | src/ sem erro |
| `pnpm test` | 165 passaram, 2 falharam, os dois em tests/unit/person-view.test.ts (usam `personViewLabel`, linhas 38-40 e 54) | o resto não quebrou |
| `pnpm build` | não rodado: um `next dev` que eu não iniciei está rodando e usa a pasta `.next` | nada |
| `pnpm test:e2e` | não rodado (responsabilidade do qa) | nada |

## O que o qa deve atualizar
- tests/unit/person-view.test.ts: tirar o import de `personViewLabel` (linha 6) e checar os rótulos por `PERSON_VIEWS` (linhas 38-40 e 54-55), como o reviewer sugeriu. Opcional: testes de `viewHref` com os caminhos de nova despesa e nova receita.
- Depois: `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` e `pnpm build`.

## Veredito
- warning: C-01 e C-02 corrigidos no código; typecheck e testes de unidade ficam vermelhos até o qa ajustar tests/unit/person-view.test.ts.
