---
id: credit-cards-002
module: credit-cards
source: manual-regras-financeiras.md
location: pages 12-13 (section 5 Parcelamento)
kind: rule
summary: Divisão da compra parcelada em centavos (PA-01 a PA-09) — resto na primeira parcela, 1 a 24 parcelas, sem juros, parcela mínima de R$ 0,01, exemplos, exibição "(2/10)" e edição que só recalcula parcelas fora de fatura fechada.
tokens: 750
---

# 5. Parcelamento

### 5.1 Como uma compra é dividida

Uma compra parcelada no cartão é dividida em parcelas de valor igual,
calculadas em centavos. Quando a divisão não é exata, sobra um resto em
centavos.

PA-01. O valor de cada parcela é o valor total em centavos dividido pelo
número de parcelas, descartando a parte fracionária.

PA-02. O resto da divisão é somado à **primeira** parcela.

PA-03. A soma de todas as parcelas é sempre igual ao valor total da compra,
sem diferença de nenhum centavo.

PA-04. O número de parcelas vai de 1 a 24. Uma compra em 1 parcela é uma
compra à vista no cartão.

PA-05. O sistema não calcula juros de parcelamento. Se o parcelamento tiver
juros, o valor total informado já deve incluir os juros.

### 5.2 Exemplos

| Valor total | Parcelas | Primeira parcela | Demais parcelas |
|---|---|---|---|
| R$ 300,00 | 3 | R$ 100,00 | R$ 100,00 |
| R$ 100,00 | 3 | R$ 33,34 | R$ 33,33 |
| R$ 1.000,00 | 7 | R$ 142,90 | R$ 142,85 |
| R$ 0,05 | 2 | R$ 0,03 | R$ 0,02 |
| R$ 1.999,99 | 12 | R$ 166,73 | R$ 166,66 |

Conferência do segundo exemplo: 10000 centavos divididos por 3 dão 3333,
com resto 1. A primeira parcela fica com 3334 centavos e as outras duas com
3333. Total: 3334 + 3333 + 3333 = 10000.

<!-- page 13 -->

### 5.3 Valor mínimo da parcela

PA-06. Nenhuma parcela pode ser menor que R$ 0,01. Por isso, o número de
parcelas não pode ser maior que o valor total em centavos. Uma compra de
R$ 0,05 aceita no máximo 5 parcelas.

### 5.4 Como as parcelas aparecem

Cada parcela aparece na lista de lançamentos do mês do vencimento da fatura
em que ela entrou, com a descrição da compra seguida do número da parcela.
Exemplo: "Geladeira (2/10)".

A compra original continua visível como um único lançamento, com o valor
total e a indicação "em 10 parcelas".

### 5.5 Edição de uma compra parcelada

PA-07. Ao editar o valor ou o número de parcelas, o sistema recalcula apenas
as parcelas que ainda não estão em fatura fechada. As parcelas em fatura
fechada não mudam.

PA-08. Se a edição fizer a soma das parcelas ficar diferente do novo valor
total por causa das parcelas já fechadas, a diferença vai para a primeira
parcela ainda não fechada.

PA-09. Não é possível reduzir o número de parcelas para menos do que o
número de parcelas já em fatura fechada.
