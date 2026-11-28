---
demand: 0006-filter-person-view
from: reviewer
to: orchestrator
mode:
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: approved
---

# Handoff 23 · reviewer → orquestrador

## O que foi feito
Rodada 2 da revisão. Lidos: handoffs 18 a 22, request.md ("Mensagens posteriores", 2026-11-28), [delivery.md](../delivery.md), evals.md, plan.md ("Conhecimento a atualizar"), status.md de transactions, src/domain/transactions/person-view.ts, src/components/month-list.tsx, tests/unit/person-view.test.ts e tests/e2e/person-view.spec.ts.
- R-01 corrigido: "Mudanças no conhecimento" (delivery.md:60-75) traz só status.md, index.md e stack.md. A data da 0019 e as respostas 1 a 3 da spec estão em "Pendências e riscos" (delivery.md:47-53), como o usuário decidiu. O status ganha a linha de "Problemas conhecidos" (delivery.md:69). Nenhum link para 0020-0022. A 0019 está mesmo com `date:` vazio, e a 0019 é a última decisão (Glob). [confirmed]
- R-02 corrigido: linha nova em "Problemas conhecidos" para o grupo sem nome acessível (delivery.md:72). [confirmed]
- C-01 corrigido: `viewHref` (person-view.ts:62-69) é o único lugar que monta o endereço com `visao`. `monthListHref` (:82) e os botões (month-list.tsx:100, :105) usam essa função. Grep em src/: nada mais monta `visao`. As páginas só leem `VIEW_PARAM`. [confirmed]
- C-02 corrigido: `personViewLabel` saiu. Grep em src/ e tests/: nenhum uso. Os rótulos são testados por `PERSON_VIEWS` (person-view.test.ts:29-47). [confirmed]
- T-01 corrigido: AC-09 (person-view.spec.ts:361-371) e AC-14 (:449-463) comparam com `monthKey(todayIsoBrasilia())`. Os 5 lançamentos continuam checados em `/lancamentos/2026-11`. [confirmed]
- R1 corrigido como a qa sugeriu (person-view.spec.ts:579-592): o endereço e "Luana" marcada são checados no mês atual, e as 3 linhas em novembro. [confirmed]
- Novos testes de `viewHref` (person-view.test.ts:171-194): as asserções usam os endereços da decisão 0019. Nada de `.skip`, `.only`, `.todo` ou `.fixme` em tests/ (Grep). [confirmed]
- Checagens: `pnpm typecheck` saída 0; `pnpm test` 172 passaram, 9 arquivos. Os números batem com delivery.md:25. [confirmed]
- Nada novo nas correções: os endereços são os mesmos, nenhum texto mudou e nenhum arquivo ficou fora das tarefas T-01, T-02, T-05 e T-07. [confirmed]

## O que não foi feito
- `pnpm test:e2e` (96) e a build não foram rodados de novo. Vale o handoff 21. Há um `next dev` do usuário rodando, e eu não o toquei.
- O ramo "fora de novembro" de AC-09, AC-14 e R1 só foi lido. Ele só roda a partir de 01/12/2026 (delivery.md:31).

## Falhas
- Nenhuma.

## Riscos e pedidos fora da pasta da demanda
- O princípio 4 fica aberto até a demanda de conhecimento separada. Isso está escrito no delivery e no status. [confirmed] (handoffs/22-evaluator.md)

## Verdict
- approved: R-01, R-02, T-01, C-01, C-02 e R1 estão corrigidos como o usuário decidiu, sem achado novo. O próximo passo é o gate de fechamento do usuário.
