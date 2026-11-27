---
decision: 0005-trim-description-and-reason
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0005 · Espaços das pontas da descrição e do motivo são tirados e não são gravados

## Contexto
A descrição tem de 3 a 120 caracteres, mas a fonte não diz se espaços do início e do fim contam. A pergunta 7 da v1 da 0001 perguntou isso, e a v2 trouxe duas suposições: a descrição é gravada sem esses espaços, e os do meio não mudam. Na 0002, a pergunta 13 da v2 levou a mesma regra ao motivo do cancelamento. [confirmed] (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 7, e "Respostas do usuário"; work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto", item 13)

## Decisão
Os espaços do início e do fim da descrição e do motivo do cancelamento são tirados antes de validar e não são gravados. Na descrição, os espaços do meio ficam como foram digitados. Um motivo só com espaços conta como vazio.

> "7. Sim, tira os espaços e ignora maiúsculas na checagem de duplicado." (2026-11-27, 0001-register-transaction, revisão da v1)

> "As duas suposições estão confirmadas." (2026-11-27, 0001-register-transaction, revisão da v2)

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 2)

> "Concordo com as duas sugestões, 13 e 14. Pode ir para o portão." (2026-11-27, 0002-approve-transactions-prd, revisão da v2; vale aqui o item 13)

Suposições confirmadas na revisão da v2 da 0001, como estão em work/0001-register-transaction/spec.md, "Respostas do usuário": "descrição gravada sem os espaços das pontas; espaços do meio mantidos".

Sugestão aceita no item 13 da 0002, como está em work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto": "tirar os espaços das pontas como na descrição, então só espaços conta como vazio."

## Alternativas consideradas
- Nenhuma registrada: as perguntas 7 da 0001 e 13 da 0002 não listavam outra opção. (work/0001-register-transaction/spec.md e work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto")

## Consequências
- Os limites de 3 e 120 caracteres da descrição contam sem os espaços das pontas: "  ab  " mostra "A descrição deve ter pelo menos 3 caracteres."; " Padaria " é gravada como "Padaria"; "Mercado  da semana" é gravada assim. (prd.md, "Descrição sem espaços nas pontas"; work/0001-register-transaction/spec.md, AC-31)
- O motivo "  Compra duplicada  " é gravado como "Compra duplicada", e "   " mostra "Informe o motivo do cancelamento.". (prd.md, TRA-R12; work/0002-approve-transactions-prd/spec.md, AC-15)

## Onde se aplica
- modules/transactions/prd.md, regra "Descrição sem espaços nas pontas" e TRA-R12
- work/0001-register-transaction/spec.md, AC-31
