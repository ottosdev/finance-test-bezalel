---
decision: 0010-missing-day-goes-to-last-day
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0010 · Em "Repetir do mês anterior", dia inexistente vai para o último dia do mês

## Contexto
LR-02 copia os lançamentos para o mesmo dia do mês atual, mas a fonte não diz o que fazer quando o dia não existe (por exemplo, 31 copiado para fevereiro). Era uma das lacunas do PRD e virou a pergunta 5 da v1 da 0002. [confirmed] (work/0002-approve-transactions-prd/request.md, "Riscos vistos na triagem"; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
Se o dia do lançamento copiado não existe no mês atual, a cópia vai para o último dia do mês atual.

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 5)

Sugestão aceita no item 5, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "dia inexistente vai para o último dia do mês atual".

## Alternativas consideradas
- Nenhuma registrada: o texto da pergunta 5 da v1 não ficou na spec, só a sugestão aceita. (work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Consequências
- Um lançamento de 31 de janeiro copiado para fevereiro de 2027 vai para 28 de fevereiro de 2027. (prd.md, TRA-R16; work/0002-approve-transactions-prd/spec.md, AC-11)

## Onde se aplica
- modules/transactions/prd.md, TRA-R16
