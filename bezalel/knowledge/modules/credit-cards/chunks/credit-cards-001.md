---
id: credit-cards-001
module: credit-cards
source: manual-regras-financeiras.md
location: pages 9-11 (section 4 Cartões de crédito)
kind: rule
summary: Cadastro do cartão (apelido, titular, dias de fechamento e vencimento de 1 a 28, limite, ativo), regras CC-01 a CC-10, em qual fatura a compra entra (com exemplos), estados da fatura, caso de uso pagar a fatura e limite comprometido.
tokens: 1300
---

# 4. Cartões de crédito

### 4.1 Cadastro do cartão

Todo cartão de crédito usado pelo casal precisa ser cadastrado antes de
receber lançamentos. O cadastro tem os campos abaixo.

| Campo | Obrigatório | Descrição |
|---|---|---|
| Apelido | Sim | Nome para identificar o cartão, como "Nubank Otto". Único. |
| Titular | Sim | Otto ou Luana. |
| Dia de fechamento | Sim | Dia do mês em que a fatura fecha, de 1 a 28. |
| Dia de vencimento | Sim | Dia do mês em que a fatura vence, de 1 a 28. |
| Limite | Não | Limite total do cartão, em reais. |
| Ativo | Sim | Cartões inativos não recebem novas compras. |

O titular do cartão não precisa ser o responsável pela compra. Luana pode
usar um cartão adicional cujo titular é Otto. O responsável é sempre quem
comprou (RL-08).

### 4.2 Regras dos cartões

CC-01. O dia de fechamento e o dia de vencimento vão de 1 a 28, para que
existam em todos os meses, inclusive fevereiro.

CC-02. O vencimento acontece sempre depois do fechamento. Se o dia de
vencimento for menor que o dia de fechamento, o vencimento é no mês
seguinte ao do fechamento. Exemplo: fechamento no dia 25 e vencimento no dia
5 significa que a fatura que fecha em 25 de março vence em 5 de abril.

CC-03. Um cartão com compras não pode ser apagado. Ele pode ser desativado.

CC-04. Mudar o dia de fechamento ou de vencimento vale apenas para as faturas
que ainda não fecharam. Faturas fechadas mantêm as datas originais.

<!-- page 10 -->

### 4.3 Em qual fatura a compra entra

Esta é a regra mais importante do cartão. Ela define quando cada compra vai
ser paga.

CC-05. Uma compra feita **antes** do dia de fechamento entra na fatura que
fecha naquele mês.

CC-06. Uma compra feita **no dia** do fechamento ou depois dele entra na
fatura que fecha no mês seguinte.

CC-07. Em uma compra parcelada, a primeira parcela segue as regras CC-05 e
CC-06. Cada parcela seguinte entra na fatura do mês seguinte ao da parcela
anterior.

Exemplos, para um cartão com fechamento no dia 25 e vencimento no dia 5:

| Data da compra | Fatura | Vencimento |
|---|---|---|
| 10 de março | Fecha em 25 de março | 5 de abril |
| 24 de março | Fecha em 25 de março | 5 de abril |
| 25 de março | Fecha em 25 de abril | 5 de maio |
| 30 de março | Fecha em 25 de abril | 5 de maio |

### 4.4 A fatura

A fatura reúne todas as parcelas de compras que entram em um mesmo
fechamento de um cartão. Ela tem três estados:

- **Aberta:** ainda recebe compras. Vai até o dia anterior ao fechamento.
- **Fechada:** não recebe mais compras. Aguarda pagamento.
- **Paga:** o casal marcou a fatura como paga.

CC-08. O valor da fatura é a soma das parcelas que ela contém, menos as
parcelas canceladas.

CC-09. A fatura é marcada como paga manualmente, pelo valor total. O sistema
não trabalha com pagamento parcial de fatura.

CC-10. Uma fatura paga não pode voltar a ficar aberta ou fechada.

<!-- page 11 -->

### 4.5 Caso de uso: pagar a fatura

**Ator:** Otto ou Luana.

**Pré-condição:** existe uma fatura fechada.

**Fluxo principal:**

1. O usuário abre a lista de faturas do mês.
2. O sistema mostra as faturas com vencimento no mês, com cartão, valor,
   vencimento e estado.
3. O usuário escolhe uma fatura fechada e a opção "Marcar como paga".
4. O sistema pede a data do pagamento. O padrão é hoje.
5. O usuário confirma.
6. O sistema marca a fatura como paga e mostra "Fatura paga."

**Fluxos alternativos:**

- 3a. A fatura ainda está aberta: a opção "Marcar como paga" não aparece.
- 4a. A data do pagamento é anterior à data de fechamento da fatura: o
  sistema não aceita e mostra "A data do pagamento não pode ser anterior ao
  fechamento da fatura."

### 4.6 Limite do cartão

Quando o limite é informado, o sistema mostra quanto do limite está
comprometido: a soma de todas as parcelas ainda não pagas daquele cartão. O
sistema avisa quando uma nova compra fizer o comprometido passar do limite,
mas não impede a compra, porque o banco é quem decide se aprova.
