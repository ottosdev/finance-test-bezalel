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

# Handoff 27 · evaluator → orquestrador

## O que foi feito
- Rodada 1 de evals: 32 casos em [evals.md](../evals.md), tirados de VL-01 a VL-12, das duas mensagens do usuário, RL-01 a RL-12, AC-01 a AC-35, PB-04, PB-07 e PL-01. 31 caught, 1 escaped. [confirmed] (evals.md, "Casos")
- App rodado pelo avaliador: build de produção em `.next-e2e`, `next start` na 3150 com o banco de testes; parado no fim, porta livre. O `next dev` do usuário não foi tocado. [confirmed] (evals/server.log; `lsof` na 3150)
- Cada caso foi provado no servidor (Server Action chamada por HTTP, sem a validação do navegador) e, quando o usuário chega pela tela, também no Playwright. Os scripts e as saídas estão em [evals/](../evals/). [confirmed] (evals/*.out)

## O que não foi feito
- Nenhum código, teste, spec ou plano foi alterado.

## Falhas
- EV-32 · envios iguais simultâneos (AC-27, RL-12): esperado "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?" para o segundo envio, sem gravá-lo; obtido: dois envios iguais ao mesmo tempo gravam os dois, sem a pergunta (6 de 6 tentativas; com 5 em paralelo, 2 gravados). Causa: code. `src/server/transactions/register.ts` procura o duplicado e insere em comandos separados, sem transação nem trava. [confirmed] (evals/dup-probes.out, evals/race-repeat.out)
  - Sugestão: procura e gravação numa transação com `pg_advisory_xact_lock` pela chave do RL-12; acrescentar ao T-13 um teste com dois registros iguais em paralelo.
  - Na tela, um duplo clique e dois navegadores clicando juntos deram 1 lançamento (EV-31; evals/ui-race.out). O furo aparece quando os dois pedidos chegam ao servidor juntos.

## Perguntas em aberto
- 1. Tipo desconhecido enviado direto ao servidor ("transfer") dá erro 500 e não grava nada; a spec não tem mensagem para isso. Sugestão: aceitar como está.
- 2. "Passado sem limite" aceita 01/01/0001 (lista "Janeiro de 1"). Quer um limite inferior? Sugestão: aceitar como está nesta demanda.

## Riscos e pedidos fora da pasta da demanda
- Os scripts de eval apagam a tabela `transactions` só do banco `finance_test` (o script recusa outra URL). [confirmed] (evals/lib.mjs)

## Veredito
- warning: EV-32 escapou (causa code); corrigir e repetir na rodada 2, ou o usuário decide. Faltam ainda as respostas às perguntas 1 e 2.
