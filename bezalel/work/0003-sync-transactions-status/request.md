---
demand: 0003-sync-transactions-status
created: 2026-11-27
kind: knowledge
modules: [transactions]
state: done
---

# 0003 · Sincronizar o status de Lançamentos com o PRD aprovado

## Como o usuário escreveu
> Sincronizar o status.md de transactions com o PRD aprovado.

## Triagem
- **Tipo:** knowledge, porque o pedido é atualizar o status.md de um módulo, sem código. [inferred] (pedido do usuário)
- **Módulo principal:** transactions. [confirmed] (knowledge/index.md, linha do módulo transactions; modules/transactions/status.md)
- **Também toca:** nenhum. Os módulos credit-cards, dashboard, categories e auth aparecem só como dependências citadas no PRD; nenhum arquivo deles muda. [inferred] (prd.md, seção "Depende de outros módulos")
- **Requisitos do PRD envolvidos:** TRA-R01 a TRA-R19 (o PRD inteiro). TRA-R18 e TRA-R19 não existem no status.md. [confirmed] (prd.md, tabela "Requisitos"; status.md, tabela "Requisitos", que vai só até TRA-R17)
- **Estado do módulo agora:** not-started. O histórico do status ainda diz "prd.md escrito, aguardando aprovação (approved: false)", mas o PRD está com `approved: true` e `approved_on: 2026-11-27`. [confirmed] (status.md, linha 42; prd.md, frontmatter)
- **Chunks para ler primeiro:** nenhum chunk é necessário. A fonte de verdade é o prd.md aprovado. Também servem a spec e os handoffs da demanda 0002 e o request.md da demanda 0001, para o histórico e o estado real.

## Riscos vistos na triagem
- A demanda 0002 está com `state: done`, mas não atualizou o status.md nem registrou decisões em `bezalel/decisions/`, que nem existe. Isso fere o princípio 4. Esta demanda corrige o status.md. As decisões da 0002 continuam pendentes, e cabe ao usuário dizer se entram aqui. [confirmed] (0002/request.md, frontmatter; 0002/handoffs/04-analyst.md, "O que não foi feito"; Glob vazio em bezalel/decisions/)
- O handoff 04 da 0002 termina em `warning`, com a pergunta 15 aberta: a mensagem para "quem está cancelando" vazio. O PRD foi aprovado com essa lacuna (TRA-R12 marcado [gap]; "Lacunas em aberto"). O status deve mostrar a lacuna como item em aberto, sem inventar o texto. [confirmed] (prd.md, TRA-R12 e "Lacunas em aberto"; 0002/handoffs/04-analyst.md)
- Em modules/transactions/index.md, o prd.md ainda aparece como "(rascunho, aguardando aprovação)". O pedido cita só o status.md, então esse índice fica fora, a menos que o usuário o inclua. [confirmed] (modules/transactions/index.md, linha 13)
- A demanda 0001 (feature, `state: spec`, spec v3 aprovada) toca este módulo. Nada foi construído, então nenhum requisito pode sair de `pending`. Se o status citar a 0001, deve ser só como demanda em andamento. [confirmed] (0001/request.md, frontmatter e "Mensagens posteriores"; status.md, "O que existe")
- A 0001 propôs uma divisão chamada "0002-card-expense-installments", mas o número 0002 foi usado por outra demanda. Quando essa divisão for aberta, vai receber um número novo. Isso não afeta o status.md. [confirmed] (0001/request.md, "Mensagens posteriores"; pasta work/0002-approve-transactions-prd)
- O que vem de login no PRD (o responsável padrão em TRA-R03 e quem cancelou em TRA-R12) depende do módulo auth, que ainda não tem chunks. O status pode precisar disso como risco. [confirmed] (prd.md, "Depende de outros módulos")

## Mensagens posteriores
- 2026-11-27 · Respostas do usuário à triagem, literais: "1. Sim, como item em aberto no status. 2. Sim, corrige o texto do índice do módulo transactions. 3. Use 'Escolha quem está cancelando.'. Depois pode ir para o portão."
  - 1: as decisões da 0002 entram no status.md como item em aberto (não se cria `bezalel/decisions/` nesta demanda).
  - 2: modules/transactions/index.md entra no escopo, para corrigir o texto "(rascunho, aguardando aprovação)". Risco aceito pelo usuário: o fluxo normalmente não altera índices durante uma demanda.
  - 3: a mensagem para "quem está cancelando" vazio é "Escolha quem está cancelando." (fecha a lacuna de TRA-R12).
- 2026-11-27 · spec v1 aprovada pelo usuário
