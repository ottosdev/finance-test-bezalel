---
module: transactions
name: Lançamentos
updated: 2026-11-27
---

# Lançamentos

## Ordem de leitura
Escolha os chunks pelo resumo abaixo e abra só os que precisar.

## Arquivos do módulo
- [prd.md](prd.md): o que o módulo deve ser. (aprovado em 2026-11-27; alteração de TRA-R12 aprovada na demanda 0003)
- [status.md](status.md): o que o módulo é agora. (not-started)

## Chunks

| Id | Tipo | Resumo | Fonte | Local |
|---|---|---|---|---|
| [transactions-001](chunks/transactions-001.md) | reference | Objetivo do sistema, os 5 princípios (caixa único do casal, responsável por lançamento, valores em centavos, cancelar em vez de apagar, mês fechado só com faturas pagas), permissões iguais, visões Otto/Luana/Casal e moeda única BRL. | manual-regras-financeiras.md | pages 3 (section 1 Introdução) |
| [transactions-002](chunks/transactions-002.md) | rule | Tabela de campos do lançamento, regras RL-01 a RL-12 (valor positivo em centavos, data até 30 dias no futuro, saída do caixa no cartão vs dinheiro/débito/Pix, edição até o fechamento, cancelamento com rastro, duplicados) e casos de uso de registrar despesa e receita. | manual-regras-financeiras.md | pages 4-6 (section 2 Lançamentos) |
| [transactions-003](chunks/transactions-003.md) | validation | Tabela de validações dos lançamentos VL-01 a VL-17 com as mensagens exatas, e as 4 regras gerais das mensagens (junto do campo, todas de uma vez, no navegador e no servidor, formulário mantém os dados). | manual-regras-financeiras.md | pages 14-15 (sections 6.1 and 6.3) |
| [transactions-004](chunks/transactions-004.md) | rule | Regras LR-01 a LR-04 — na primeira versão os recorrentes não são gerados automaticamente; opção "Repetir do mês anterior" copia lançamentos escolhidos como lançamentos independentes; geração automática fica para decisão futura. | manual-regras-financeiras.md | page 18 (section 8 Lançamentos recorrentes) |
| [transactions-005](chunks/transactions-005.md) | reference | Definições dos 12 termos do negócio — caixa, lançamento, responsável, titular, fechamento do cartão, vencimento, fatura, parcela, comprometido, fechamento do mês, ajuste e meta de economia. | manual-regras-financeiras.md | page 20 (section 10 Definições) |

## Chunks relacionados

| Id | Módulo | Por quê |
|---|---|---|
| [credit-cards-001](../credit-cards/chunks/credit-cards-001.md) | credit-cards | RL-05: a despesa no cartão sai do caixa no vencimento da fatura em que cair (CC-05 a CC-07). |
| [credit-cards-002](../credit-cards/chunks/credit-cards-002.md) | credit-cards | Parcelas aparecem como lançamentos "(2/10)"; cancelamento e edição de compra parcelada (RL-11, PA-07 a PA-09). |
| [dashboard-001](../dashboard/chunks/dashboard-001.md) | dashboard | Fechamento do mês trava a edição e o cancelamento de lançamentos (RL-09, FM-05, FM-07). |
