---
demand: 0006-filter-person-view
from: evaluator
to: orchestrator
mode: eval
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: approved
---

# Handoff 15 · evaluator → orquestrador

## O que foi feito
- Rodada 1 de evals: [evals.md](../evals.md), 27 casos, todos caught. Sondas em [evals/probes.mjs](../evals/probes.mjs), saída em [evals/probes.out](../evals/probes.out). (AC-01 a AC-15, R1 a R3, P5, RL-08)
- Servidor (EV-01 a EV-18): valores ruins de `visao` (inexistente, maiúsculas, vazio, repetido, espaço, injeção, 5000 caracteres) abrem em "Casal" sem mensagem; outros parâmetros de filtro são ignorados; `/?visao=otto` volta a "Casal"; bordas do mês (31/10, 01/11, 30/11, 01/12); filtro pelo responsável, não pela descrição; visão vazia; destino do "Voltar". [confirmed] (evals/probes.out)
- Tela (EV-19 a EV-26): AC-11 com recarregar; troca de visão tira mensagem e destaque; voltar do navegador sem passo extra; cliques rápidos; erro de validação no meio; recarregar o formulário no meio; `visao=joao` no formulário; AC-15. EV-27 confere o banco. [confirmed] (evals/probes.out)

## O que não foi feito
- Nada ficou not-tested.

## Riscos e pedidos fora da pasta da demanda
- O app foi construído em `.next-e2e` (a mesma pasta do QA) e rodado na porta 3160 com o banco de testes; parado no fim. O `next dev` do usuário na 3000 não foi tocado. O banco de testes ficou sem lançamentos no fim. [confirmed] (lsof)

## Verdict
- approved: 27 de 27 casos caught; o próximo passo é o modo `report`.
