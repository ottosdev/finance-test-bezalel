---
decision: 0015-cancellation-reason-required
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0015 · Motivo do cancelamento obrigatório, com até 500 caracteres

## Contexto
RL-10 exige o motivo do cancelamento, mas a fonte não diz se é obrigatório, o tamanho nem as mensagens. A pergunta 7 da v1 da 0002 perguntou isso; a resposta trouxe o tamanho e a mensagem de vazio, e a pergunta 13 da v2 pediu a mensagem acima do limite. [confirmed] (work/0002-approve-transactions-prd/request.md, "Riscos vistos na triagem"; work/0002-approve-transactions-prd/spec.md, "Respostas do usuário" e "Perguntas em aberto", item 13)

## Decisão
O motivo do cancelamento é obrigatório, com até 500 caracteres. Motivo vazio mostra "Informe o motivo do cancelamento."; motivo acima de 500 caracteres mostra "O motivo deve ter no máximo 500 caracteres.".

> "7: obrigatório, até 500 caracteres, mensagem 'Informe o motivo do cancelamento.'." (2026-11-27, 0002-approve-transactions-prd, revisão da v1)

> "Concordo com as duas sugestões, 13 e 14. Pode ir para o portão." (2026-11-27, 0002-approve-transactions-prd, revisão da v2; vale aqui o item 13)

Sugestão aceita no item 13, como está em work/0002-approve-transactions-prd/spec.md, "Perguntas em aberto": "Sugestão: "O motivo deve ter no máximo 500 caracteres.", no mesmo molde da observação".

## Alternativas consideradas
- Nenhuma registrada: a resposta ao item 7 veio do usuário, e o item 13 trazia só a sugestão. (work/0002-approve-transactions-prd/spec.md, "Respostas do usuário" e "Perguntas em aberto", item 13)

## Consequências
- Um motivo de 500 caracteres é aceito; um de 501 mostra "O motivo deve ter no máximo 500 caracteres.". (prd.md, TRA-R12; work/0002-approve-transactions-prd/spec.md, AC-15)
- Os espaços das pontas do motivo seguem a decisão 0005: só espaços conta como vazio. (prd.md, TRA-R12)

## Onde se aplica
- modules/transactions/prd.md, TRA-R12
