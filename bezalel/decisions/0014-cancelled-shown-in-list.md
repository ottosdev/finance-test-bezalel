---
decision: 0014-cancelled-shown-in-list
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0014 · Cancelados aparecem na lista do mês com a marca "cancelado"

## Contexto
RL-10 manda tirar o cancelado das somas e mantê-lo visível no histórico, mas não diz se ele aparece na lista do mês. A pergunta 12 da v1 da 0002 perguntou isso, junto com os filtros da lista (ver decisão 0013). [confirmed] (prd.md, RL-10 e TRA-R12; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
Os lançamentos cancelados aparecem na lista do mês com a marca "cancelado".

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 12)

Sugestão aceita no item 12, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "só visão por pessoa, cancelados com "cancelado"". Esta decisão registra a segunda parte.

## Alternativas consideradas
- Nenhuma registrada: o texto da pergunta 12 da v1 não ficou na spec, só a sugestão aceita. (work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Consequências
- O cancelado continua fora de todas as somas, mesmo aparecendo na lista. (prd.md, TRA-R12; RL-10)

## Onde se aplica
- modules/transactions/prd.md, TRA-R09 e TRA-R12
