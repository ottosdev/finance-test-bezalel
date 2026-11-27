---
decision: 0003-typist-not-recorded
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0004-record-transactions-decisions
modules: [transactions, auth]
status: accepted
superseded_by:
---

# 0003 · Quem digitou o lançamento não é registrado nesta versão

## Contexto
RL-08 diz que o responsável é quem comprou ou recebeu, não quem digitou. A triagem da 0001 levantou se o sistema deveria guardar também quem digitou, lembrando que sem login isso não teria de onde vir. A pergunta voltou como item 3 da v1 da 0001 e item 6 da v1 da 0002. [confirmed] (work/0001-register-transaction/request.md, "Riscos vistos na triagem"; work/0001-register-transaction/spec.md, "Perguntas em aberto", item 3; prd.md, RL-08)

## Decisão
Quem digitou o lançamento não é registrado nesta versão, só o responsável. O assunto deve ser revisto quando o módulo auth existir.

> "3. Não guardar agora." (2026-11-27, 0001-register-transaction, revisão da v1)

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 6)

Sugestão aceita no item 6, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "não guardar quem digitou na primeira versão, rever com auth".

## Alternativas consideradas
- Guardar quem digitou, além do responsável: sem login, esse dado não teria de onde vir. (work/0001-register-transaction/request.md, "Riscos vistos na triagem")

## Consequências
- O lançamento guarda só o responsável; RL-08 não muda. (prd.md, RL-08 e TRA-R04)
- "Registrar quem digitou cada lançamento" fica fora do escopo do módulo nesta versão. (prd.md, "Fora do escopo")

## Onde se aplica
- modules/transactions/prd.md, "Fora do escopo" e RL-08
- work/0001-register-transaction/spec.md, "Fora do escopo"
