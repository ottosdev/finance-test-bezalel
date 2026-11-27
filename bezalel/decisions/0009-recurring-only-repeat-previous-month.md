---
decision: 0009-recurring-only-repeat-previous-month
date: 2026-11-27
demand: 0002-approve-transactions-prd
recorded_in: 0004-record-transactions-decisions
modules: [transactions]
status: accepted
superseded_by:
---

# 0009 · Nesta versão, recorrentes só com "Repetir do mês anterior"

## Contexto
No init ficou aberta a lacuna: "Lançamentos recorrentes (salário, aluguel, assinaturas) entram no módulo de Lançamentos desde o início ou ficam para depois?". A fonte diz que na primeira versão os recorrentes não são gerados automaticamente e deixa a geração automática para decisão futura (LR-01 a LR-04). A pergunta 1 da v1 da 0002 pediu a confirmação do usuário. [confirmed] (context.md, "Lacunas em aberto"; work/0002-approve-transactions-prd/request.md, "Riscos vistos na triagem"; modules/transactions/index.md, resumo de transactions-004)

## Decisão
Nesta versão, lançamentos recorrentes não são gerados automaticamente; o módulo oferece só "Repetir do mês anterior".

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 1)

Sugestão aceita no item 1, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "recorrentes só "Repetir do mês anterior"".

## Alternativas consideradas
- Recorrentes desde o início, com geração automática: não foi a escolha do usuário; a fonte deixa a geração automática para decisão futura. (context.md, "Lacunas em aberto"; prd.md, "Fora do escopo"; LR-04)

## Consequências
- "Repetir do mês anterior" copia os lançamentos escolhidos para o mesmo dia do mês atual, como lançamentos independentes. (prd.md, TRA-R16; LR-02 e LR-03)
- A geração automática fica fora do escopo nesta versão. (prd.md, "Fora do escopo")
- A lacuna de recorrentes em context.md tem resposta e pode ser fechada. (context.md, "Lacunas em aberto")

## Onde se aplica
- modules/transactions/prd.md, TRA-R16, "Recorrentes" e "Fora do escopo"
- context.md, "Lacunas em aberto"
