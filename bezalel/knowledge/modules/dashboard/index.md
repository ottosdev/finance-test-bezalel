---
module: dashboard
name: Painel
updated: 2026-11-27
---

# Painel

## Ordem de leitura
Escolha os chunks pelo resumo abaixo e abra só os que precisar.

## Arquivos do módulo
- prd.md: o que o módulo deve ser. (criado em uma etapa posterior)
- status.md: o que o módulo é agora. (criado em uma etapa posterior)

## Chunks

| Id | Tipo | Resumo | Fonte | Local |
|---|---|---|---|---|
| [dashboard-001](chunks/dashboard-001.md) | rule | O que o painel mostra no mês (receitas, despesas, saldo, faturas, gastos por categoria e por pessoa, próximos 3 meses) por visão, regras FM-01 a FM-07 (fatura conta no mês do vencimento, fechar em ordem, só com faturas pagas, reabertura) e saldo acumulado. | manual-regras-financeiras.md | pages 16-17 (section 7 Fechamento do mês) |

## Chunks relacionados

| Id | Módulo | Por quê |
|---|---|---|
| [transactions-001](../transactions/chunks/transactions-001.md) | transactions | Princípio 5: o mês só fecha quando todas as faturas com vencimento no mês estiverem pagas; visões Otto, Luana e Casal. |
| [categories-001](../categories/chunks/categories-001.md) | categories | Seção 3.4: gastos por categoria no fechamento e categorias desativadas nos relatórios. |
| [credit-cards-001](../credit-cards/chunks/credit-cards-001.md) | credit-cards | Faturas do mês, estados da fatura e pagamento, que o painel lista e o fechamento exige. |
