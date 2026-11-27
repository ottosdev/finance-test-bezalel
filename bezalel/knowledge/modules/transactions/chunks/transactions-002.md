---
id: transactions-002
module: transactions
source: manual-regras-financeiras.md
location: pages 4-6 (section 2 Lançamentos)
kind: rule
summary: Tabela de campos do lançamento, regras RL-01 a RL-12 (valor positivo em centavos, data até 30 dias no futuro, saída do caixa no cartão vs dinheiro/débito/Pix, edição até o fechamento, cancelamento com rastro, duplicados) e casos de uso de registrar despesa e receita.
tokens: 1500
---

# 2. Lançamentos

### 2.1 O que é um lançamento

Lançamento é o registro de um movimento de dinheiro: uma receita (dinheiro
que entra) ou uma despesa (dinheiro que sai). Toda compra, todo salário,
toda conta paga vira um lançamento.

### 2.2 Campos do lançamento

Todo lançamento tem os campos abaixo.

| Campo | Obrigatório | Descrição |
|---|---|---|
| Tipo | Sim | Receita ou despesa. |
| Valor | Sim | Valor em reais, maior que zero, guardado em centavos. |
| Data | Sim | Data em que o dinheiro entrou ou saiu. |
| Descrição | Sim | Texto livre, de 3 a 120 caracteres. |
| Categoria | Sim | Uma das categorias ativas (ver capítulo 3). |
| Responsável | Sim | Otto ou Luana. |
| Forma de pagamento | Sim, para despesas | Dinheiro, débito, Pix ou cartão de crédito. |
| Cartão | Sim, se a forma for cartão | Um dos cartões cadastrados (ver capítulo 4). |
| Parcelas | Sim, se a forma for cartão | De 1 a 24. O padrão é 1. |
| Observação | Não | Texto livre, até 500 caracteres. |

### 2.3 Regras dos lançamentos

RL-01. O valor é sempre positivo. O tipo (receita ou despesa) é que define
se o dinheiro entra ou sai. Não existe lançamento com valor negativo.

RL-02. O valor é informado em reais com duas casas decimais e guardado em
centavos, como número inteiro. Exemplo: R$ 1.234,56 é guardado como 123456.

RL-03. A data do lançamento não pode estar mais de 30 dias no futuro. Datas
no passado são aceitas sem limite, para permitir registrar o histórico.

RL-04. Receitas não têm forma de pagamento nem cartão. Se o tipo for receita,
esses campos ficam vazios.

RL-05. Uma despesa no cartão de crédito não sai do caixa na data da compra.
Ela sai do caixa na data de vencimento da fatura em que cair (ver capítulo 4).

<!-- page 5 -->

RL-06. Uma despesa no dinheiro, no débito ou no Pix sai do caixa na própria
data do lançamento.

RL-07. A categoria precisa ser compatível com o tipo. Uma receita só pode
usar categorias de receita, e uma despesa só pode usar categorias de
despesa.

RL-08. O responsável é quem fez a compra ou quem recebeu o dinheiro, não quem
digitou o lançamento. Otto pode lançar uma compra feita por Luana, e o
responsável será Luana.

RL-09. Lançamentos podem ser editados enquanto o mês da data do lançamento
não estiver fechado. Depois do fechamento, qualquer correção é feita com um
novo lançamento de ajuste no mês corrente.

RL-10. Lançamentos não são apagados. Um lançamento pode ser cancelado, e o
cancelamento registra a data, quem cancelou e o motivo. Lançamentos
cancelados não entram em nenhuma soma, mas continuam visíveis no histórico
com a marca "cancelado".

RL-11. Cancelar uma compra parcelada cancela todas as parcelas que ainda não
estão em fatura fechada. Parcelas que já estão em fatura fechada continuam
valendo, porque já foram cobradas.

RL-12. Dois lançamentos com o mesmo valor, a mesma data, a mesma descrição e
o mesmo responsável, registrados com menos de 2 minutos de diferença, são
considerados duplicados. O sistema deve avisar e pedir confirmação antes de
gravar o segundo.

<!-- page 6 -->

### 2.4 Caso de uso: registrar uma despesa

**Ator:** Otto ou Luana.

**Pré-condição:** o usuário está autenticado na conta do casal.

**Fluxo principal:**

1. O usuário escolhe "Nova despesa".
2. O sistema mostra o formulário com a data de hoje, o responsável igual ao
   usuário que está usando o sistema e 1 parcela.
3. O usuário informa valor, descrição, categoria e forma de pagamento.
4. Se a forma for cartão de crédito, o usuário escolhe o cartão e o número
   de parcelas.
5. O usuário confirma.
6. O sistema valida os campos (ver capítulo 6).
7. O sistema grava o lançamento. Se for no cartão, gera as parcelas e as
   distribui nas faturas (ver capítulos 4 e 5).
8. O sistema mostra a mensagem "Despesa registrada." e volta para a lista de
   lançamentos do mês.

**Fluxos alternativos:**

- 6a. Algum campo é inválido: o sistema mostra a mensagem do campo e não
  grava nada.
- 6b. O lançamento parece duplicado (RL-12): o sistema pergunta "Já existe
  um lançamento igual registrado agora há pouco. Deseja registrar mesmo
  assim?". Se o usuário confirmar, grava. Se não, volta ao formulário.
- 7a. A data cai em um mês fechado: o sistema não grava e mostra a mensagem
  "Este mês já foi fechado. Registre um ajuste no mês atual."

### 2.5 Registrar uma receita

O registro de receita segue o mesmo fluxo, sem os passos de forma de
pagamento, cartão e parcelas. A mensagem de sucesso é "Receita registrada."
