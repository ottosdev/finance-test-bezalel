---
decision: 0004-today-in-brasilia-time
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0004 · "Hoje" é a data no horário de Brasília

## Contexto
RL-03 limita a data a 30 dias no futuro, e o formulário abre com a data de hoje, mas a fonte não diz qual fuso define "hoje". A pergunta 6 da v1 da 0001 perguntou isso. Na 0002, o item 2 da v1 levou as respostas da 0001 para o módulo todo. [confirmed] (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 6; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
"Hoje" é a data no horário de Brasília (America/Sao_Paulo), no navegador e no servidor, qualquer que seja o fuso configurado no navegador.

> "6. Horário de Brasília." (2026-11-27, 0001-register-transaction, revisão da v1)

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 2)

Sugestão aceita no item 2, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "respostas da 0001 valem para o módulo".

## Alternativas consideradas
- Nenhuma registrada: a pergunta 6 da 0001 não listava opções. (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 6)

## Consequências
- A data padrão do formulário e o limite de 30 dias usam a data de Brasília. (prd.md, RL-03 e TRA-R03)
- Exemplo: às 28/11/2026 02:30 em UTC, que é 27/11/2026 23:30 em Brasília, o formulário abre com 27/11/2026; 27/12/2026 é aceita e 28/12/2026 é recusada, também no servidor. (work/0001-register-transaction/spec.md, AC-30)

## Onde se aplica
- modules/transactions/prd.md, RL-03 e TRA-R03
- work/0001-register-transaction/spec.md, AC-04 e AC-30
