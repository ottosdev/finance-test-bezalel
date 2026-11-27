---
module: credit-cards
name: Cartões de crédito
updated: 2026-11-27
---

# Cartões de crédito

## Ordem de leitura
Escolha os chunks pelo resumo abaixo e abra só os que precisar.

## Arquivos do módulo
- prd.md: o que o módulo deve ser. (criado em uma etapa posterior)
- status.md: o que o módulo é agora. (criado em uma etapa posterior)

## Chunks

| Id | Tipo | Resumo | Fonte | Local |
|---|---|---|---|---|
| [credit-cards-001](chunks/credit-cards-001.md) | rule | Cadastro do cartão (apelido, titular, dias de fechamento e vencimento de 1 a 28, limite, ativo), regras CC-01 a CC-10, em qual fatura a compra entra (com exemplos), estados da fatura, caso de uso pagar a fatura e limite comprometido. | manual-regras-financeiras.md | pages 9-11 (section 4 Cartões de crédito) |
| [credit-cards-002](chunks/credit-cards-002.md) | rule | Divisão da compra parcelada em centavos (PA-01 a PA-09) — resto na primeira parcela, 1 a 24 parcelas, sem juros, parcela mínima de R$ 0,01, exemplos, exibição "(2/10)" e edição que só recalcula parcelas fora de fatura fechada. | manual-regras-financeiras.md | pages 12-13 (section 5 Parcelamento) |
| [credit-cards-003](chunks/credit-cards-003.md) | validation | Tabela de validações do cadastro de cartão VC-01 a VC-05 com as mensagens exatas (apelido vazio ou repetido, dias de fechamento e vencimento fora de 1 a 28, limite negativo). | manual-regras-financeiras.md | page 15 (section 6.2 Validações dos cartões) |

## Chunks relacionados

| Id | Módulo | Por quê |
|---|---|---|
| [transactions-003](../transactions/chunks/transactions-003.md) | transactions | Seção 6.3: regras gerais das mensagens também valem para o formulário de cartão. |
| [dashboard-001](../dashboard/chunks/dashboard-001.md) | dashboard | FM-01 e FM-04: a fatura conta no mês do vencimento e precisa estar paga para fechar o mês. |
