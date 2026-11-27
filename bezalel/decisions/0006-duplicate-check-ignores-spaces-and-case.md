---
decision: 0006-duplicate-check-ignores-spaces-and-case
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0006 · Na checagem de duplicado, a descrição ignora espaços das pontas e maiúsculas

## Contexto
RL-12 trata como possível duplicado o lançamento com mesmo valor, data, descrição e responsável registrado com menos de 2 minutos de diferença, mas não diz como comparar a descrição. A pergunta 7 da v1 da 0001 perguntou isso. Na 0002, o item 2 da v1 levou as respostas da 0001 para o módulo todo. [confirmed] (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 7; prd.md, RL-12)

## Decisão
Na checagem de duplicado, a descrição é comparada sem os espaços do início e do fim e sem diferença entre maiúsculas e minúsculas.

> "7. Sim, tira os espaços e ignora maiúsculas na checagem de duplicado." (2026-11-27, 0001-register-transaction, revisão da v1)

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 2)

Sugestão aceita no item 2, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "respostas da 0001 valem para o módulo".

## Alternativas consideradas
- Nenhuma registrada: a pergunta 7 da 0001 não listava outra opção. (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 7)

## Consequências
- Com "Padaria" gravada às 10:00:00, a mesma despesa às 10:01:00 com "padaria " ou "  PADARIA" mostra a pergunta de duplicado; com "Padaria Central", grava direto. (prd.md, RL-12 e TRA-R07; work/0001-register-transaction/spec.md, AC-32)

## Onde se aplica
- modules/transactions/prd.md, RL-12 e TRA-R07
- work/0001-register-transaction/spec.md, AC-32
