---
decision: 0011-installment-purchase-editing
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions, credit-cards]
status: accepted
superseded_by:
---

# 0011 · Na compra parcelada, só os campos descritivos são editáveis, para todas as parcelas

## Contexto
A fonte define a edição de valor e número de parcelas (PA-07 a PA-09), mas não diz o que acontece ao editar os outros campos de uma compra parcelada. Era uma das lacunas do PRD e virou a pergunta 8 da v1 da 0002. [confirmed] (work/0002-approve-transactions-prd/request.md, "Riscos vistos na triagem"; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
Em uma compra parcelada, o usuário pode editar descrição, categoria, responsável e observação, e a mudança vale para todas as parcelas. Cartão e data não podem ser editados.

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 8)

Sugestão aceita no item 8, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "parcelada edita descrição, categoria, responsável e observação para todas as parcelas, cartão e data não".

## Alternativas consideradas
- Nenhuma registrada: o texto da pergunta 8 da v1 não ficou na spec, só a sugestão aceita. (work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Consequências
- Para mudar cartão ou data, o usuário cancela a compra e a registra de novo. (prd.md, TRA-R19)
- Editar cartão ou data de uma compra parcelada fica fora do escopo. (prd.md, "Fora do escopo")
- A edição vale também para parcelas em fatura já fechada; como são só campos descritivos, o total da fatura não muda. [inferred] (work/0002-approve-transactions-prd/handoffs/03-analyst.md, risco 4)
- A decisão entra na futura demanda de despesa no cartão com parcelas, que ainda não foi aberta. (work/0002-approve-transactions-prd/handoffs/03-analyst.md, risco 3)

## Onde se aplica
- modules/transactions/prd.md, TRA-R19 e "Fora do escopo"
