---
decision: 0008-adjustment-as-regular-entry
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0008 · Ajuste é um lançamento comum no mês atual, com a marca "ajuste" e a referência ao mês fechado

## Contexto
RL-09 manda corrigir um mês fechado com um ajuste no mês corrente, mas nem a fonte nem os chunks diziam como o ajuste é identificado; TRA-R15 estava como [gap]. A pergunta 4 da v1 da 0002 perguntou isso, e a sugestão já dizia que a resposta vira decisão. [confirmed] (work/0002-approve-transactions-prd/request.md, "Riscos vistos na triagem"; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
O ajuste é um lançamento comum no mês atual, com a marca "ajuste" e a referência ao mês fechado que corrige. Uma despesa lançada a mais é corrigida por uma receita de ajuste.

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 4)

Sugestão aceita no item 4, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "ajuste como lançamento comum no mês atual com a marca "ajuste" e a referência ao mês fechado, despesa a mais corrigida por receita de ajuste, e isso vira decisão".

## Alternativas consideradas
- Nenhuma registrada: o texto da pergunta 4 da v1 não ficou na spec, só a sugestão aceita. (work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Consequências
- Como o valor é sempre positivo, corrigir uma despesa lançada a mais é uma receita de ajuste, e corrigir uma receita lançada a mais é uma despesa de ajuste. (prd.md, TRA-R15; RL-01)
- Exemplo: uma despesa lançada a mais em outubro já fechado é corrigida com uma receita de ajuste em novembro que aponta para outubro. (work/0002-approve-transactions-prd/spec.md, AC-10)

## Onde se aplica
- modules/transactions/prd.md, TRA-R15 e TRA-R14
