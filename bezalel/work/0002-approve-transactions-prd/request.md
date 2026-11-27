---
demand: 0002-approve-transactions-prd
created: 2026-11-27
kind: knowledge
modules: [transactions, credit-cards, dashboard, categories, auth]
state: done
---

# 0002 · Revisar e aprovar o PRD de Lançamentos

## Como o usuário escreveu
> Quero revisar e aprovar o PRD do módulo de lançamentos (transactions).

## Triagem
- **Tipo:** knowledge, porque o pedido é revisar e aprovar o PRD de um módulo, sem código. [inferred] (pedido do usuário)
- **Módulo principal:** transactions. [confirmed] (knowledge/index.md, linha do módulo transactions; modules/transactions/prd.md com `approved: false`)
- **Também toca:** credit-cards, dashboard, categories, auth, só como dependências citadas no PRD; nenhum PRD deles é alterado aqui. [inferred] (prd.md, seção "Depende de outros módulos"; chunks relacionados em modules/transactions/index.md)
- **Requisitos do PRD envolvidos:** TRA-R01 a TRA-R17 (o PRD inteiro).
- **Estado do módulo agora:** not-started; PRD em rascunho, `approved: false` (modules/transactions/status.md).
- **Chunks para ler primeiro:** transactions-002, transactions-003, transactions-004, transactions-005, credit-cards-002, dashboard-001; transactions-001 e credit-cards-001 se precisar.

## Riscos vistos na triagem
- O PRD tem 9 lacunas em aberto que pedem resposta do usuário antes da aprovação; aprovar sem respondê-las deixaria regras indefinidas (ajuste, motivo do cancelamento, mensagem da observação acima de 500 caracteres, dia 31 em "Repetir do mês anterior", edição de parcelada). [confirmed] (prd.md, seção "Lacunas em aberto")
- Erro de formatação no PRD: TRA-R13 e TRA-R14 estão na mesma linha da tabela (`|| TRA-R14`), então TRA-R14 não aparece como linha própria. [confirmed] (prd.md, linha 34)
- A lacuna "A seção 6.2 da fonte não está nos chunks deste módulo" já tem resposta: a seção 6.2 são as validações de cartão VC-01 a VC-05, no chunk credit-cards-003; não são regras de lançamento. [confirmed] (modules/credit-cards/index.md, linha de credit-cards-003)
- A lacuna de recorrentes em context.md continua aberta; a fonte responde (LR-01 a LR-04), mas falta a confirmação do usuário, e context.md fica fora desta demanda até lá. [confirmed] (context.md, "Lacunas em aberto"; transactions-004)
- TRA-R15 (ajuste) depende de uma definição que nem a fonte nem os chunks trazem; pode exigir decisão registrada em `bezalel/decisions/`. [confirmed] (prd.md, TRA-R15 marcado [gap])
- O módulo auth não tem chunks; o PRD de lançamentos assume usuário autenticado e "usuário atual" como responsável padrão (TRA-R03). [confirmed] (modules/auth/index.md, "Nenhum ainda")

## Mensagens posteriores
- 2026-11-27 · spec v3 aprovada pelo usuário
