---
demand: 0001-register-transaction
from: evaluator
to: orchestrator
mode: eval
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: warning
---

# Handoff 30 · avaliador → orquestrador

## O que foi feito
- Rodada 2 de evals em [evals.md](../evals.md): 32 casos, 32 caught, 0 escaped. [confirmed] (evals.md, "Casos" e "Rodadas")
- App rodado pelo avaliador: novo build de produção em `.next-e2e` (contém `pg_advisory_xact_lock`, a correção do [handoff 28](28-developer.md)), `next start` na 3150 com o banco de testes; parado no fim, porta livre, 0 linhas em `transactions`. O `next dev` do usuário não foi tocado. [confirmed] (evals/server-r2.log; `lsof` na 3150)
- EV-32 (AC-27, RL-12) agora caught: com `node evals/race-repeat-r2.mjs`, 2 envios iguais em paralelo dão 1 gravado e 1 pergunta em 10 de 10; 5 em paralelo dão 1 gravado e 4 perguntas em 10 de 10, também misturando "Padaria", "  PADARIA" e "padaria " (AC-32); envios diferentes (Otto e Luana) em paralelo gravam os dois; 2 confirmados em paralelo gravam os dois (AC-28). Na tela, dois navegadores: 1 gravado e 1 pergunta em 3 de 3. [confirmed] (evals/race-repeat-r2.out, evals/dup-probes-r2.out, evals/ui-race-r2.out)
- Regressão: os 31 casos caught da rodada 1 rodados de novo com os mesmos scripts. Servidor 78/78, com os mesmos casos da rodada 1; duplicados em sequência todos caught; tela igual à rodada 1, fora os ids gravados. [confirmed] (evals/server-probes-r2.out, evals/dup-probes-r2.out, evals/ui-probes-r2.out)

## O que não foi feito
- Nenhum código, teste, spec ou plano foi alterado. O `report.md` não foi escrito: ele espera as respostas às perguntas abaixo.

## Perguntas em aberto
- 1. Tipo desconhecido ("transfer") enviado direto ao servidor continua dando erro 500 sem gravar nada (evals/dup-probes-r2.out); a spec não tem mensagem para isso. Sugestão: aceitar como está. Continua com o usuário.
- 2. "Passado sem limite" continua aceitando 01/01/0001 (lista "Janeiro de 1"). Sugestão: aceitar como está nesta demanda. Continua com o usuário.

## Riscos e pedidos fora da pasta da demanda
- Os scripts de eval apagam a tabela `transactions` só do banco `finance_test` (o script recusa outra URL). [confirmed] (evals/lib.mjs)

## Veredito
- warning: nenhum caso escapado; só faltam as respostas do usuário às perguntas 1 e 2. Depois delas, o próximo passo é o modo report.
