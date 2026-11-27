---
module: transactions
name: Lançamentos
state: not-started
updated: 2026-11-27
---

# Lançamentos: status

## Requisitos

| Id | Situação | Evidência |
|---|---|---|
| TRA-R01 | pending | [gap] nada construído ainda |
| TRA-R02 | pending | [gap] nada construído ainda |
| TRA-R03 | pending | [gap] nada construído ainda |
| TRA-R04 | pending | [gap] nada construído ainda |
| TRA-R05 | pending | [gap] nada construído ainda |
| TRA-R06 | pending | [gap] nada construído ainda |
| TRA-R07 | pending | [gap] nada construído ainda |
| TRA-R08 | pending | [gap] nada construído ainda |
| TRA-R09 | pending | [gap] nada construído ainda |
| TRA-R10 | pending | [gap] nada construído ainda |
| TRA-R11 | pending | [gap] nada construído ainda |
| TRA-R12 | pending | [gap] nada construído ainda |
| TRA-R13 | pending | [gap] nada construído ainda |
| TRA-R14 | pending | [gap] nada construído ainda |
| TRA-R15 | pending | [gap] nada construído ainda |
| TRA-R16 | pending | [gap] nada construído ainda |
| TRA-R17 | pending | [gap] nada construído ainda |
| TRA-R18 | pending | [gap] nada construído ainda |
| TRA-R19 | pending | [gap] nada construído ainda |

## O que existe
- Nada ainda. A demanda 0001-register-transaction tem a spec v3 aprovada, mas nada foi construído. [confirmed] (work/0001-register-transaction/request.md, frontmatter `state: spec` e "Mensagens posteriores")

## Decisões tomadas
- [0001 · Sem login, o responsável abre vazio e é escolhido entre Otto e Luana](../../../decisions/0001-no-login-manual-responsible.md) (accepted; 0001 e 0002; TRA-R03, TRA-R05)
- [0002 · Sem login, quem cancela é escolhido no formulário de cancelamento](../../../decisions/0002-canceller-chosen-in-cancel-form.md) (accepted; 0002; TRA-R12)
- [0003 · Quem digitou o lançamento não é registrado nesta versão](../../../decisions/0003-typist-not-recorded.md) (accepted; 0001 e 0002; "Fora do escopo")
- [0004 · "Hoje" é a data no horário de Brasília](../../../decisions/0004-today-in-brasilia-time.md) (accepted; 0001 e 0002; RL-03)
- [0005 · Espaços das pontas da descrição e do motivo são tirados e não são gravados](../../../decisions/0005-trim-description-and-reason.md) (accepted; 0001 e 0002; "Descrição sem espaços nas pontas", TRA-R12)
- [0006 · Na checagem de duplicado, a descrição ignora espaços das pontas e maiúsculas](../../../decisions/0006-duplicate-check-ignores-spaces-and-case.md) (accepted; 0001 e 0002; RL-12)
- [0007 · Lista do mês: data mais recente primeiro; na mesma data, o último registrado primeiro](../../../decisions/0007-month-list-order.md) (accepted; 0001 e 0002; TRA-R09)
- [0008 · Ajuste é um lançamento comum no mês atual, com a marca "ajuste"](../../../decisions/0008-adjustment-as-regular-entry.md) (accepted; 0002; TRA-R15)
- [0009 · Nesta versão, recorrentes só com "Repetir do mês anterior"](../../../decisions/0009-recurring-only-repeat-previous-month.md) (accepted; 0002; TRA-R16)
- [0010 · Em "Repetir do mês anterior", dia inexistente vai para o último dia do mês](../../../decisions/0010-missing-day-goes-to-last-day.md) (accepted; 0002; TRA-R16)
- [0011 · Na compra parcelada, só os campos descritivos são editáveis](../../../decisions/0011-installment-purchase-editing.md) (accepted; 0002; TRA-R19)
- [0012 · Na edição, a categoria desativada pode ser mantida](../../../decisions/0012-deactivated-category-kept-on-edit.md) (accepted; 0002; TRA-R11)
- [0013 · A visão por pessoa é o único filtro da lista](../../../decisions/0013-person-view-only-filter.md) (accepted; 0002; TRA-R10)
- [0014 · Cancelados aparecem na lista do mês com a marca "cancelado"](../../../decisions/0014-cancelled-shown-in-list.md) (accepted; 0002; TRA-R09)
- [0015 · Motivo do cancelamento obrigatório, com até 500 caracteres](../../../decisions/0015-cancellation-reason-required.md) (accepted; 0002; TRA-R12)
- Mensagem para "quem está cancelando" vazio: "Escolha quem está cancelando.". Decidido na 0003 (triagem, item 3). [confirmed] (resposta do usuário em 2026-11-27 na demanda 0003, item 3)

## Problemas conhecidos
- Resolvido na 0004: as decisões das demandas 0001 e 0002 estão registradas em `bezalel/decisions/` (0001 a 0015), com `status: accepted` desde o OK do usuário no portão em 2026-11-27. A 0002 foi fechada como `done` sem cumprir o princípio 4. [confirmed] (resposta do usuário em 2026-11-27 na demanda 0003, item 1; resposta do usuário em 2026-11-27 na demanda 0004, item 3; work/0002-approve-transactions-prd/request.md, frontmatter; work/0002-approve-transactions-prd/handoffs/03-analyst.md, risco 2)
- Risco: o módulo auth não tem chunks. O responsável padrão (TRA-R03) e quem cancelou (TRA-R12), quando houver login, ainda não têm regra escrita. [confirmed] (prd.md, "Depende de outros módulos"; work/0002-approve-transactions-prd/handoffs/04-analyst.md, risco 3)

## Histórico
- 2026-11-27 · módulo criado · estado not-started; prd.md escrito, aguardando aprovação (approved: false).
- 2026-11-27 · 0001-register-transaction · spec v3 aprovada (receita, e despesa em dinheiro, débito ou Pix); nada construído; estado continua not-started.
- 2026-11-27 · 0002-approve-transactions-prd · prd.md aprovado (approved: true, approved_on: 2026-11-27), com TRA-R18 e TRA-R19 novos e a lacuna da mensagem de TRA-R12 aberta; o status.md não foi atualizado nessa demanda.
- 2026-11-27 · 0003-sync-transactions-status · status.md sincronizado com o prd.md (TRA-R01 a TRA-R19, todos pending); mensagem de TRA-R12 definida pelo usuário; spec v1 e prd.md aprovados pelo usuário no portão (approved_on: 2026-11-27).
- 2026-11-27 · 0004-record-transactions-decisions · decisões das demandas 0001 e 0002 registradas em `bezalel/decisions/` (0001 a 0015); "Decisões tomadas" com um link por decisão; spec v2 aprovada pelo usuário no portão e decisões `accepted` (2026-11-27); nada construído; estado continua not-started.
- 2026-11-27 · 0005-close-recurring-gap · lacuna de recorrentes do context.md fechada com a decisão 0009; nada construído; estado continua not-started.
