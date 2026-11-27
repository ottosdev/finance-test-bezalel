---
decision: 0002-canceller-chosen-in-cancel-form
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions, auth]
status: accepted
superseded_by:
---

# 0002 · Sem login, quem cancela é escolhido no formulário de cancelamento

## Contexto
RL-10 exige registrar quem cancelou um lançamento, mas sem login não há usuário atual. Na revisão da v2 da 0002, a pergunta 14 perguntou se o formulário de cancelamento pediria quem está cancelando ou se o cancelamento ficaria sem autor. [confirmed] (work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto", item 14; prd.md, RL-10)

## Decisão
Até o módulo auth existir, o formulário de cancelamento pede quem está cancelando, com as opções Otto e Luana, e esse campo é obrigatório, como o responsável.

> "Concordo com as duas sugestões, 13 e 14. Pode ir para o portão." (2026-11-27, 0002-approve-transactions-prd, revisão da v2; vale aqui o item 14)

Sugestão aceita no item 14, como está em work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto": "Sugestão: pedir Otto ou Luana no formulário de cancelamento, obrigatório, como o responsável."

## Alternativas consideradas
- O cancelamento fica sem autor, e isso vira desvio registrado: não foi a escolha do usuário; a sugestão partiu de RL-10, que exige o autor. (work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto", item 14)

## Consequências
- O cancelamento registra data, quem cancelou e o motivo; quem cancelou vem do formulário enquanto não houver login. (prd.md, TRA-R12)
- O campo vazio mostra "Escolha quem está cancelando.", texto definido depois, na demanda 0003. (prd.md, TRA-R12; work/0003-sync-transactions-status/request.md, "Mensagens posteriores", item 3)
- Com login, a origem de quem cancelou ainda não está escrita e deve ser revista com auth. (work/0002-approve-transactions-prd/handoffs/04-analyst.md, risco 3; modules/transactions/status.md, "Problemas conhecidos")

## Onde se aplica
- modules/transactions/prd.md, TRA-R12 e "Depende de outros módulos" (auth)
