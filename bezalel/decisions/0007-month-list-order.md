---
decision: 0007-month-list-order
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0007 · Lista do mês: data mais recente primeiro; na mesma data, o último registrado primeiro

## Contexto
Depois de gravar, o sistema volta para a lista de lançamentos do mês, mas a fonte não diz a ordem das linhas. A pergunta 8 da v2 da 0001 perguntou isso. Na 0002, o item 2 da v1 levou as respostas da 0001 para o módulo todo. [confirmed] (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 8; work/0001-register-transaction/handoffs/03-analyst.md, "Perguntas em aberto")

## Decisão
A lista de lançamentos do mês mostra primeiro a data mais recente; na mesma data, o último registrado vem primeiro.

> "8. Data mais recente primeiro, como você sugeriu." (2026-11-27, 0001-register-transaction, revisão da v2)

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 2)

Sugestão aceita na pergunta 8 da 0001, como está em work/0001-register-transaction/handoffs/03-analyst.md: "data mais recente primeiro; na mesma data, o último registrado primeiro."

## Alternativas consideradas
- Nenhuma registrada: a pergunta 8 da 0001 trazia só a sugestão. (work/0001-register-transaction/handoffs/03-analyst.md)

## Consequências
- A data vem antes da hora de registro: uma despesa de 20/11 registrada às 10:30 fica abaixo de uma de 27/11 registrada às 09:00. (prd.md, TRA-R09; work/0001-register-transaction/spec.md, AC-35)
- O sistema precisa guardar o momento do registro; RL-12 já exige isso, e o plano deve usar o mesmo campo. (work/0001-register-transaction/handoffs/04-analyst.md, "Riscos")

## Onde se aplica
- modules/transactions/prd.md, TRA-R09
- work/0001-register-transaction/spec.md, AC-33 e AC-35
