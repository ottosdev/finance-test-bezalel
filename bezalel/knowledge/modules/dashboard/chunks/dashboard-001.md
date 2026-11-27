---
id: dashboard-001
module: dashboard
source: manual-regras-financeiras.md
location: pages 16-17 (section 7 Fechamento do mês)
kind: rule
summary: O que o painel mostra no mês (receitas, despesas, saldo, faturas, gastos por categoria e por pessoa, próximos 3 meses) por visão, regras FM-01 a FM-07 (fatura conta no mês do vencimento, fechar em ordem, só com faturas pagas, reabertura) e saldo acumulado.
tokens: 700
---

# 7. Fechamento do mês

### 7.1 Para que serve

O fechamento do mês é o momento em que o casal confere tudo o que entrou e
saiu e trava o mês contra alterações. O painel mostra a situação do mês
antes, durante e depois do fechamento.

### 7.2 O que o painel mostra

Para o mês escolhido, o painel mostra:

1. **Receitas do mês:** soma das receitas com data no mês.
2. **Despesas do mês:** soma das despesas no dinheiro, débito e Pix com data
   no mês, mais as faturas de cartão com vencimento no mês.
3. **Saldo do mês:** receitas menos despesas.
4. **Faturas do mês:** cada fatura com vencimento no mês, com valor e estado.
5. **Gastos por categoria:** despesas do mês agrupadas por categoria, da
   maior para a menor.
6. **Gastos por pessoa:** despesas do mês separadas entre Otto e Luana. As
   parcelas contam para o responsável da compra.
7. **Próximos meses:** soma das parcelas já lançadas para cada um dos três
   meses seguintes.

Todos os valores podem ser vistos nas visões "Otto", "Luana" e "Casal". Na
visão de uma pessoa, aparecem só os lançamentos em que ela é a responsável.

### 7.3 Regra de contagem das faturas

FM-01. No painel, uma compra no cartão conta como despesa do mês em que a
fatura vence, e não do mês em que a compra foi feita. Isso segue a regra
RL-05.

FM-02. Nos gastos por categoria e por pessoa, cada parcela conta com a
categoria e o responsável da compra original.

<!-- page 17 -->

### 7.4 Como fechar o mês

FM-03. O mês só pode ser fechado depois do seu último dia.

FM-04. O mês só pode ser fechado se todas as faturas com vencimento nele
estiverem pagas.

FM-05. Ao fechar, o sistema grava o resumo do mês (receitas, despesas e
saldo) e não permite mais editar ou cancelar lançamentos com data nesse
mês.

FM-06. Os meses são fechados em ordem. Não é possível fechar março se
fevereiro ainda estiver aberto.

FM-07. Um mês fechado pode ser reaberto apenas se o mês seguinte ainda não
estiver fechado. A reabertura registra quem reabriu, quando e o motivo.

### 7.5 Saldo acumulado

O saldo acumulado é a soma dos saldos de todos os meses fechados. O painel
mostra o saldo acumulado até o último mês fechado e o saldo previsto do mês
atual somado a ele.
