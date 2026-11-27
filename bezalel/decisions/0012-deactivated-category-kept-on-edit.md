---
decision: 0012-deactivated-category-kept-on-edit
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions, categories]
status: accepted
superseded_by:
---

# 0012 · Na edição, a categoria desativada pode ser mantida; a troca é só por ativas

## Contexto
RC-04 diz que a categoria desativada não aparece na escolha de novos lançamentos, mas continua nos antigos. A fonte não diz o que acontece ao editar um lançamento antigo com categoria desativada. A pergunta 11 da v1 da 0002 perguntou isso. [confirmed] (prd.md, RC-04; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Decisão
Ao editar um lançamento cuja categoria foi desativada, a categoria pode ser mantida; ao trocar a categoria, só as ativas aparecem para escolha.

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 11)

Sugestão aceita no item 11, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "categoria desativada mantida na edição, troca só com ativas".

## Alternativas consideradas
- Nenhuma registrada: o texto da pergunta 11 da v1 não ficou na spec, só a sugestão aceita. (work/0002-approve-transactions-prd/spec.md, "Respostas do usuário")

## Consequências
- A edição não obriga a trocar uma categoria desativada. (prd.md, TRA-R11)
- O módulo categories deve continuar entregando a categoria desativada nos lançamentos antigos. (prd.md, "Depende de outros módulos", categories)

## Onde se aplica
- modules/transactions/prd.md, TRA-R11 e "Depende de outros módulos" (categories)
