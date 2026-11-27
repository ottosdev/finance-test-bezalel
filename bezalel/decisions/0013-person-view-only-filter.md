---
decision: 0013-person-view-only-filter
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0013 · A visão por pessoa é o único filtro da lista nesta versão

## Contexto
A fonte define as visões Otto, Luana e Casal, mas não diz se a lista tem outros filtros. A pergunta 12 da v1 da 0002 perguntou isso, junto com a forma de mostrar os cancelados (ver decisão 0014). [confirmed] (prd.md, TRA-R10; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
Nesta versão, a lista de lançamentos só filtra pela visão Otto, Luana ou Casal.

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 12)

Sugestão aceita no item 12, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "só visão por pessoa, cancelados com "cancelado"". Esta decisão registra a primeira parte.

## Alternativas consideradas
- Filtros por categoria, tipo ou forma de pagamento: ficaram fora desta versão. (prd.md, "Fora do escopo")

## Consequências
- TRA-R10 diz que a visão por pessoa é o único filtro. (prd.md, TRA-R10)
- Filtros por categoria, tipo ou forma de pagamento ficam fora do escopo nesta versão. (prd.md, "Fora do escopo")

## Onde se aplica
- modules/transactions/prd.md, TRA-R10 e "Fora do escopo"
