---
original: manual-regras-financeiras.md
ingested: 2026-11-27
pages: 20
---

<!-- page 1 -->

# Manual de Regras Financeiras do Casal

**Sistema de Finanças Pessoais — Otto e Luana**

Versão 1.0
Novembro de 2026

Documento de referência para o registro de receitas, despesas, cartões de
crédito e fechamento mensal da conta compartilhada do casal.

Uso interno.

<!-- page 2 -->

## Sumário

1. Introdução .............................................. 3
2. Lançamentos ............................................. 4
3. Categorias .............................................. 7
4. Cartões de crédito ...................................... 9
5. Parcelamento ............................................ 12
6. Validações e mensagens .................................. 14
7. Fechamento do mês ....................................... 16
8. Lançamentos recorrentes ................................. 18
9. Metas de economia ....................................... 19
10. Definições ............................................. 20

<!-- page 3 -->

## 1. Introdução

### 1.1 Objetivo

Este manual define as regras que o sistema de finanças do casal deve seguir.
O sistema existe para que Otto e Luana saibam, a qualquer momento, quanto
entrou, quanto saiu, quanto ainda vai sair nos cartões e quanto sobra no fim
do mês.

### 1.2 Princípios

1. Todo o dinheiro é do casal. Não existem contas pessoais separadas: todas
   as receitas entram no mesmo caixa e todas as despesas saem dele.
2. Cada lançamento registra quem foi o responsável (Otto ou Luana). Isso não
   separa o dinheiro: serve apenas para saber quem comprou ou quem recebeu.
3. Nenhum valor é arredondado sem regra escrita. Todo valor é guardado em
   centavos.
4. Nada é apagado sem deixar rastro. Lançamentos podem ser cancelados, mas o
   cancelamento fica registrado.
5. O mês só é considerado fechado quando todas as faturas com vencimento no
   mês estiverem marcadas como pagas.

### 1.3 A quem se aplica

As regras valem para os dois usuários da conta compartilhada. Ambos têm as
mesmas permissões: qualquer um pode lançar, editar, cancelar e fechar o mês.
O sistema oferece três visões dos mesmos dados: "Otto", "Luana" e "Casal".
A visão "Casal" é a soma das outras duas.

### 1.4 Moeda

Todos os valores estão em reais (BRL). O sistema não trabalha com outras
moedas. Compras feitas em moeda estrangeira no cartão são lançadas pelo
valor em reais que aparece na fatura.

<!-- page 4 -->

## 2. Lançamentos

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

<!-- page 7 -->

## 3. Categorias

### 3.1 O que é uma categoria

Categoria é o grupo a que um lançamento pertence. Ela serve para entender
para onde o dinheiro vai e de onde ele vem. Cada categoria é de receita ou
de despesa, nunca das duas.

### 3.2 Categorias padrão

O sistema começa com as categorias abaixo. Elas não podem ser apagadas, mas
podem ser desativadas.

| Código | Nome | Tipo | Exemplos |
|---|---|---|---|
| REC-SAL | Salário | Receita | Salário mensal, 13º, férias |
| REC-EXT | Renda extra | Receita | Freelas, vendas, bônus |
| REC-REN | Rendimentos | Receita | Juros de aplicações, dividendos |
| REC-OUT | Outras receitas | Receita | Presentes em dinheiro, reembolsos |
| DES-MOR | Moradia | Despesa | Aluguel, condomínio, IPTU |
| DES-CON | Contas da casa | Despesa | Luz, água, gás, internet, celular |
| DES-ALI | Alimentação | Despesa | Mercado, feira, padaria |
| DES-RES | Restaurantes | Despesa | Restaurantes, delivery, lanches |
| DES-TRA | Transporte | Despesa | Combustível, aplicativo, ônibus, estacionamento |
| DES-SAU | Saúde | Despesa | Plano de saúde, farmácia, consultas |
| DES-EDU | Educação | Despesa | Cursos, livros, mensalidades |
| DES-LAZ | Lazer | Despesa | Cinema, viagens, passeios |
| DES-ASS | Assinaturas | Despesa | Streaming, aplicativos, academia |
| DES-VES | Vestuário | Despesa | Roupas, calçados |
| DES-PRE | Presentes | Despesa | Presentes para outras pessoas |
| DES-OUT | Outras despesas | Despesa | O que não se encaixa nas demais |

<!-- page 8 -->

### 3.3 Regras das categorias

RC-01. O casal pode criar novas categorias. Toda categoria nova precisa de
nome e tipo. O código é gerado pelo sistema.

RC-02. O nome da categoria é único dentro do mesmo tipo. Não podem existir
duas categorias de despesa chamadas "Mercado", por exemplo.

RC-03. Uma categoria não pode ser apagada se tiver algum lançamento, mesmo
cancelado. Ela pode ser desativada.

RC-04. Uma categoria desativada não aparece na escolha de novos lançamentos,
mas continua aparecendo nos lançamentos antigos e nos relatórios.

RC-05. O tipo de uma categoria não pode ser alterado depois que ela tiver
algum lançamento.

RC-06. A categoria "Outras despesas" e a categoria "Outras receitas" nunca
podem ser desativadas, para que sempre exista uma opção para qualquer
lançamento.

### 3.4 Uso das categorias nos relatórios

Os gastos por categoria são mostrados no fechamento do mês (capítulo 7). As
categorias desativadas aparecem nos relatórios dos meses em que tiveram
lançamentos.

<!-- page 9 -->

## 4. Cartões de crédito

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

<!-- page 12 -->

## 5. Parcelamento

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

<!-- page 14 -->

## 6. Validações e mensagens

### 6.1 Validações dos lançamentos

| Código | Situação | Mensagem |
|---|---|---|
| VL-01 | Valor vazio | "Informe o valor." |
| VL-02 | Valor zero ou negativo | "O valor deve ser maior que zero." |
| VL-03 | Valor com mais de duas casas decimais | "Use no máximo duas casas decimais." |
| VL-04 | Valor acima de R$ 1.000.000,00 | "Valor acima do permitido. Confira o número digitado." |
| VL-05 | Data vazia | "Informe a data." |
| VL-06 | Data inválida (como 31 de fevereiro) | "Data inválida." |
| VL-07 | Data mais de 30 dias no futuro | "A data não pode passar de 30 dias a partir de hoje." |
| VL-08 | Descrição com menos de 3 caracteres | "A descrição deve ter pelo menos 3 caracteres." |
| VL-09 | Descrição com mais de 120 caracteres | "A descrição deve ter no máximo 120 caracteres." |
| VL-10 | Categoria vazia | "Escolha uma categoria." |
| VL-11 | Categoria incompatível com o tipo | "Esta categoria não pode ser usada neste tipo de lançamento." |
| VL-12 | Despesa sem forma de pagamento | "Escolha a forma de pagamento." |
| VL-13 | Cartão vazio com forma "cartão" | "Escolha o cartão." |
| VL-14 | Cartão inativo | "Este cartão está inativo." |
| VL-15 | Parcelas fora de 1 a 24 | "O número de parcelas deve ser de 1 a 24." |
| VL-16 | Parcela menor que R$ 0,01 | "O valor é pequeno demais para esse número de parcelas." |
| VL-17 | Data em mês fechado | "Este mês já foi fechado. Registre um ajuste no mês atual." |

<!-- page 15 -->

### 6.2 Validações dos cartões

| Código | Situação | Mensagem |
|---|---|---|
| VC-01 | Apelido vazio | "Informe o apelido do cartão." |
| VC-02 | Apelido repetido | "Já existe um cartão com esse apelido." |
| VC-03 | Dia de fechamento fora de 1 a 28 | "O dia de fechamento deve ser de 1 a 28." |
| VC-04 | Dia de vencimento fora de 1 a 28 | "O dia de vencimento deve ser de 1 a 28." |
| VC-05 | Limite negativo | "O limite não pode ser negativo." |

### 6.3 Regras gerais das mensagens

1. As mensagens aparecem junto do campo com problema, não em uma janela
   separada.
2. Todas as validações do formulário são mostradas de uma vez, e não uma
   por vez.
3. As validações são feitas no navegador, para responder rápido, e de novo
   no servidor, porque o servidor nunca confia no que vem do navegador.
4. O formulário mantém tudo o que o usuário digitou quando uma validação
   falha.

<!-- page 16 -->

## 7. Fechamento do mês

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

<!-- page 18 -->

## 8. Lançamentos recorrentes

### 8.1 O que é recorrente

Lançamento recorrente é aquele que se repete todo mês com o mesmo valor ou
com valor parecido, como salário, aluguel, condomínio, internet e
assinaturas.

### 8.2 Regras

LR-01. Na primeira versão do sistema, os lançamentos recorrentes **não**
são gerados automaticamente. O casal registra cada um a cada mês, como um
lançamento comum.

LR-02. Para facilitar, o sistema oferece a opção "Repetir do mês anterior",
que copia para o mês atual os lançamentos escolhidos do mês anterior, com a
data no mesmo dia do mês. O casal revisa os valores antes de confirmar.

LR-03. Lançamentos copiados são lançamentos comuns, independentes do
original. Editar ou cancelar a cópia não altera o original.

LR-04. A geração automática de recorrentes fica para uma versão futura e
deve ser decidida antes de ser construída.

<!-- page 19 -->

## 9. Metas de economia

### 9.1 O que é uma meta

Meta de economia é um valor que o casal quer juntar até uma data, como
"Viagem de férias: R$ 8.000,00 até dezembro".

### 9.2 Regras

ME-01. Uma meta tem nome, valor alvo e data limite.

ME-02. O casal registra quanto separou para a meta a cada mês. Esse valor
não é uma despesa: o dinheiro continua no caixa, apenas reservado.

ME-03. O painel mostra, para cada meta, quanto já foi reservado, quanto
falta e quanto seria preciso reservar por mês para chegar ao alvo na data.

ME-04. O dinheiro reservado para metas não aparece no saldo disponível do
mês, mas continua contando no saldo acumulado.

ME-05. Quando a meta é usada (por exemplo, a viagem acontece), as despesas
são lançadas normalmente e a reserva da meta é liberada.

<!-- page 20 -->

## 10. Definições

**Caixa:** o conjunto de todo o dinheiro do casal. Não existem caixas
separados por pessoa.

**Lançamento:** registro de uma receita ou de uma despesa.

**Responsável:** a pessoa que fez a compra ou recebeu o dinheiro.

**Titular:** a pessoa em nome de quem o cartão foi emitido.

**Fechamento do cartão:** dia do mês em que a fatura deixa de receber
compras.

**Vencimento:** dia em que a fatura precisa ser paga.

**Fatura:** conjunto das parcelas de um cartão que entram no mesmo
fechamento.

**Parcela:** cada parte de uma compra dividida em vários meses no cartão.

**Comprometido:** soma das parcelas ainda não pagas de um cartão.

**Fechamento do mês:** ato de conferir e travar um mês contra alterações.

**Ajuste:** lançamento feito no mês atual para corrigir um mês já fechado.

**Meta de economia:** valor que o casal quer reservar até uma data.

---

Fim do documento.
