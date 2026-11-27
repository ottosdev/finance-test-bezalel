---
decision: 0001-no-login-manual-responsible
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0004-record-transactions-decisions
modules: [transactions, auth]
status: accepted
superseded_by:
---

# 0001 · Sem login, o responsável abre vazio e é escolhido entre Otto e Luana

## Contexto
O caso de uso de registro pede usuário autenticado e usa o usuário atual como responsável padrão, mas o módulo auth não tem chunks e não há login. Na 0001, a triagem perguntou se o responsável seria escolha manual, e a spec v1 perguntou se o campo abre vazio ou já com um nome. Na 0002, o conflito entre a fonte e a 0001 em TRA-R03 voltou como pergunta 3 da v1. [confirmed] (work/0001-register-transaction/request.md, "Riscos vistos na triagem"; work/0001-register-transaction/spec.md, "Perguntas em aberto", item 1; work/0002-approve-transactions-prd/handoffs/02-analyst.md, "TRA-R03: conflito")

## Decisão
Enquanto não houver login, o responsável é escolhido manualmente entre Otto e Luana, e o campo abre vazio, sem nenhum nome escolhido. Responsável vazio mostra "Escolha o responsável.". Quando houver login, o campo abre com o usuário que está usando o sistema.

> "3. Sim, por enquanto o responsável é escolha manual entre Otto e Luana." (2026-11-27, 0001-register-transaction, triagem)

> "1. Abre vazio, com a mensagem 'Escolha o responsável.'." (2026-11-27, 0001-register-transaction, revisão da v1)

> "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." (2026-11-27, 0002-approve-transactions-prd, revisão da v1; vale aqui o item 3)

Sugestão aceita no item 3, como está em work/0002-approve-transactions-prd/spec.md, "Respostas do usuário": "responsável vazio sem login e usuário atual com login".

## Alternativas consideradas
- Abrir o formulário já com um nome escolhido: não foi a escolha do usuário; nenhum motivo registrado. (work/0001-register-transaction/spec.md, "Perguntas em aberto", item 1)
- Usar o usuário atual como responsável padrão, como diz a fonte: sem login, não há usuário atual. (work/0001-register-transaction/spec.md, "Fora do escopo")

## Consequências
- O formulário de novo lançamento abre com o responsável vazio enquanto não houver login. (prd.md, TRA-R03)
- "Escolha o responsável." entra nas validações do formulário. (prd.md, TRA-R05)
- A aplicação fica sem controle de acesso até o módulo auth existir, um desvio da pré-condição de usuário autenticado. (work/0001-register-transaction/spec.md, "Fora do escopo", "Login e autenticação")
- Quando houver login, a regra do responsável padrão ainda precisa ser escrita no módulo auth. (modules/transactions/status.md, "Problemas conhecidos", risco do auth)

## Onde se aplica
- modules/transactions/prd.md, TRA-R03, TRA-R05 e "Depende de outros módulos" (auth)
- work/0001-register-transaction/spec.md, AC-05 e AC-23
