---
demand: 0001-register-transaction
modules: [transactions, categories]
updated: 2026-11-27
version: 3
approved: true
approved_on: 2026-11-27
chunks: [transactions-001, transactions-002, transactions-003, categories-001, credit-cards-003]
---

# 0001 · Registrar despesa ou receita com categoria e responsável: spec

## Resumo
Otto ou Luana podem registrar uma receita, ou uma despesa paga em dinheiro, débito ou Pix, informando valor, data, descrição, uma das 16 categorias padrão compatível com o tipo, o responsável (Otto ou Luana) e uma observação opcional. O sistema valida cada campo com as mensagens do manual, avisa sobre possíveis duplicados, confirma a gravação e mostra uma lista simples dos lançamentos do mês. [confirmed] (request.md; resposta do usuário, 2026-11-27, itens 2, 3 e 4; resposta do usuário, 2026-11-27, revisão da v1, item 5)

## No escopo
- Registrar uma despesa com tipo, valor, data, descrição, categoria, responsável, forma de pagamento (dinheiro, débito ou Pix) e observação. [confirmed] (TRA-R01 sem cartão; transactions-002, seção 2.2 e 2.4; resposta do usuário, 2026-11-27, item 4)
- Registrar uma receita, sem forma de pagamento. [confirmed] (TRA-R02; transactions-002, RL-04 e seção 2.5)
- Formulário abre com a data de hoje, no horário de Brasília (America/Sao_Paulo), igual no navegador e no servidor. [confirmed] (TRA-R03 em parte; transactions-002, seção 2.4 passo 2; resposta do usuário, 2026-11-27, revisão da v1, item 6)
- Responsável escolhido manualmente entre Otto e Luana, independentemente de quem digita; o campo abre vazio. [confirmed] (TRA-R04; transactions-002, RL-08; resposta do usuário, 2026-11-27, item 3; resposta do usuário, 2026-11-27, revisão da v1, item 1)
- Validações VL-01 a VL-12, com as mensagens exatas, junto do campo, todas de uma vez, no navegador e no servidor, mantendo os dados digitados. [confirmed] (TRA-R05; transactions-003, seções 6.1 e 6.3)
- Duas validações sem código VL no manual, com o texto definido pelo usuário: responsável vazio e observação acima de 500 caracteres. [confirmed] (transactions-002, seção 2.2; resposta do usuário, 2026-11-27, revisão da v1, itens 1 e 2)
- Descrição sem os espaços do início e do fim: eles não contam para o mínimo de 3 e o máximo de 120 caracteres. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 7, aceitando a sugestão da pergunta 7). A descrição é gravada já sem esses espaços, e os espaços do meio ficam como foram digitados. [confirmed] (resposta do usuário, 2026-11-27, revisão da v2: "As duas suposições estão confirmadas.")
- Mensagem de sucesso "Despesa registrada." ou "Receita registrada." e retorno à lista de lançamentos do mês. [confirmed] (TRA-R06; transactions-002, seção 2.4 passo 8 e seção 2.5)
- Lista simples dos lançamentos do mês da data do lançamento gravado, com data, tipo, descrição, categoria, responsável e valor, sem visões Otto/Luana/Casal e sem filtros. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 5, aceitando a sugestão da pergunta 5). Ordem: data mais recente primeiro; na mesma data, o último registrado primeiro. [confirmed] (resposta do usuário, 2026-11-27, revisão da v2, item 8, aceitando a sugestão da pergunta 8)
- Aviso de possível duplicado e gravação só após confirmação; na comparação da descrição, espaços do início e do fim e a diferença entre maiúsculas e minúsculas são ignorados. [confirmed] (TRA-R07; transactions-002, RL-12 e fluxo 6b; resposta do usuário, 2026-11-27, revisão da v1, item 7)
- Escolha entre as 16 categorias padrão, já carregadas, filtradas pelo tipo. [confirmed] (categories-001, seção 3.2; transactions-002, RL-07; resposta do usuário, 2026-11-27, item 2)
- Valor guardado em centavos, como inteiro, sempre positivo, só em reais. [confirmed] (transactions-001, princípio 3 e seção 1.4; transactions-002, RL-01 e RL-02)

## Fora do escopo
- Despesa no cartão de crédito, escolha de cartão e parcelas, e as validações VL-13 a VL-16: vão para a 0002 (0002-card-expense-installments, ainda não aberta). [confirmed] (resposta do usuário, 2026-11-27, item 4; transactions-003, VL-13 a VL-16)
- Gerar parcelas e distribuí-las nas faturas (TRA-R08): vai para a 0002. [confirmed] (resposta do usuário, 2026-11-27, item 4; request.md, Triagem)
- Validações dos cartões da seção 6.2 do manual (VC-01 a VC-05): tratam do cadastro de cartão e não valem para esta demanda. [confirmed] (credit-cards-003; resposta do usuário, 2026-11-27, revisão da v1, item 4)
- Login e autenticação. O caso de uso exige "o usuário está autenticado na conta do casal"; esta demanda entrega o registro sem login, e a aplicação fica sem controle de acesso até o módulo auth existir. Este desvio deve ser registrado como decisão ao fechar a demanda. [confirmed] (transactions-002, seção 2.4 pré-condição; resposta do usuário, 2026-11-27, item 3)
- Responsável padrão igual ao usuário atual (parte de TRA-R03): sem login, não há usuário atual. [confirmed] (transactions-002, seção 2.4 passo 2; resposta do usuário, 2026-11-27, item 3)
- Guardar quem digitou o lançamento, além do responsável. [confirmed] (RL-08, transactions-002; resposta do usuário, 2026-11-27, revisão da v1, item 3)
- Bloqueio de lançamento em mês fechado (VL-17, TRA-R14): o fechamento do mês ainda não existe. [confirmed] (transactions-003, VL-17; request.md, Triagem)
- Cadastro, edição e desativação de categorias (RC-01 a RC-06). [confirmed] (resposta do usuário, 2026-11-27, item 2; categories-001, seção 3.3)
- Lista do mês completa: parcelas, visões Otto, Luana e Casal, filtros e navegação entre meses (TRA-R09, TRA-R10). [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 5: "Lista simples do mês")
- Editar, cancelar, ajuste e "Repetir do mês anterior" (TRA-R11, TRA-R12, TRA-R13, TRA-R15, TRA-R16, TRA-R17). [inferred] (não estão entre os requisitos listados em request.md, Triagem)
- Moedas diferentes de BRL. [confirmed] (transactions-001, seção 1.4)

## Regras de negócio
| Regra | O que significa nesta demanda | Chunk |
|---|---|---|
| Princípio 3 | Nenhum valor é arredondado; todo valor é guardado em centavos. [confirmed] | transactions-001 |
| Seção 1.4 | Só reais (BRL). [confirmed] | transactions-001 |
| Seção 2.2 | Campos obrigatórios e opcionais; descrição de 3 a 120 caracteres; observação opcional até 500 caracteres; forma de pagamento obrigatória só para despesa; responsável obrigatório. [confirmed] | transactions-002 |
| RL-01 | Valor sempre positivo; o tipo define se entra ou sai. [confirmed] | transactions-002 |
| RL-02 | Valor informado em reais com duas casas e guardado em centavos como inteiro (R$ 1.234,56 → 123456). [confirmed] | transactions-002 |
| RL-03 | Data até 30 dias no futuro; passado sem limite. "Hoje" é a data no horário de Brasília. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 6) | transactions-002 |
| RL-04 | Receita fica sem forma de pagamento. [confirmed] | transactions-002 |
| RL-06 | Despesa em dinheiro, débito ou Pix sai do caixa na própria data do lançamento. Nesta demanda, só significa que a data gravada é a data da saída; não há outra data a guardar. [confirmed] | transactions-002 |
| RL-07 | Receita só usa categorias de receita; despesa só usa categorias de despesa. [confirmed] | transactions-002 |
| RL-08 | Responsável é quem comprou ou recebeu, não quem digitou. Quem digitou não é guardado nesta demanda. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 3) | transactions-002 |
| RL-12 | Mesmo valor, data, descrição e responsável, registrados com menos de 2 minutos de diferença: avisar e pedir confirmação antes de gravar o segundo. Na descrição, ignorar espaços do início e do fim e maiúsculas/minúsculas. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 7) | transactions-002 |
| VL-01 a VL-12 | Validações e mensagens exatas desta demanda. [confirmed] | transactions-003 |
| Seção 6.3 | Mensagens junto do campo, todas de uma vez, no navegador e de novo no servidor, formulário mantém os dados. Vale também para as duas mensagens definidas pelo usuário. [inferred] (as regras 6.3 valem para "todas as validações do formulário") | transactions-003 |
| Seção 6.2 | Validações de cartão VC-01 a VC-05; não se aplicam a esta demanda. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 4) | credit-cards-003 |
| Seção 3.2 | As 16 categorias padrão, com código, nome e tipo. [confirmed] | categories-001 |
| RC-04 | Só categorias ativas aparecem na escolha. Nesta demanda as 16 estão ativas e não há como desativá-las. [confirmed] (categories-001; resposta do usuário, 2026-11-27, item 2) | categories-001 |

## Critérios de aceite
Data de referência dos exemplos: hoje = 27/11/2026, no horário de Brasília. Salvo quando dito, os campos não citados estão preenchidos com valores válidos.

### Caminho feliz
- **AC-01** Registrar despesa no Pix [confirmed] (TRA-R01, TRA-R06; transactions-002, seção 2.4 e RL-02)
  - Given o formulário de nova despesa
  - When o usuário informa valor "1.234,56", data 27/11/2026, descrição "Mercado da semana", categoria "Alimentação", responsável "Luana", forma de pagamento "Pix", observação vazia, e confirma
  - Then o lançamento é gravado como despesa, com valor 123456 (centavos), data 27/11/2026, categoria DES-ALI, responsável Luana, forma Pix e observação vazia; o sistema mostra "Despesa registrada." e vai para a lista de lançamentos de novembro de 2026
- **AC-02** Registrar despesa em dinheiro e no débito [confirmed] (TRA-R01; transactions-002, seção 2.2)
  - Given o formulário de nova despesa
  - When o usuário registra uma despesa com forma "Dinheiro" e, em seguida, outra com forma "Débito" (descrições diferentes)
  - Then as duas são gravadas, cada uma com a sua forma de pagamento, e o sistema mostra "Despesa registrada." em cada uma
- **AC-03** Registrar receita [confirmed] (TRA-R02, TRA-R06; transactions-002, RL-04 e seção 2.5)
  - Given o formulário de nova receita
  - When o usuário informa valor "8.500,00", data 05/11/2026, descrição "Salário de novembro", categoria "Salário", responsável "Otto", e confirma
  - Then o formulário não mostra o campo forma de pagamento; o lançamento é gravado como receita, com valor 850000, categoria REC-SAL, responsável Otto e forma de pagamento vazia; o sistema mostra "Receita registrada." e vai para a lista de lançamentos de novembro de 2026

### Valores iniciais e opções
- **AC-04** Data de hoje como padrão [confirmed] (TRA-R03 em parte; transactions-002, seção 2.4 passo 2)
  - Given hoje é 27/11/2026 no horário de Brasília
  - When o usuário abre o formulário de nova despesa ou de nova receita
  - Then o campo data vem preenchido com 27/11/2026
- **AC-05** Responsável manual, abrindo vazio [confirmed] (TRA-R04; transactions-002, RL-08; resposta do usuário, 2026-11-27, item 3; resposta do usuário, 2026-11-27, revisão da v1, item 1)
  - Given o usuário abre o formulário de nova despesa ou de nova receita
  - When olha o campo responsável
  - Then o campo está vazio, sem nenhum nome escolhido
  - And ao abrir o campo, as opções são exatamente "Otto" e "Luana"; qualquer uma pode ser escolhida e é a que fica gravada
- **AC-06** Formas de pagamento desta demanda [inferred] (de transactions-002, seção 2.2, menos cartão, por resposta do usuário, 2026-11-27, item 4)
  - Given o formulário de nova despesa
  - When o usuário abre o campo forma de pagamento
  - Then as opções são exatamente "Dinheiro", "Débito" e "Pix"; "Cartão de crédito" não aparece
- **AC-07** Categorias filtradas pelo tipo [confirmed] (RL-07, transactions-002; seção 3.2, categories-001)
  - Given as 16 categorias padrão carregadas
  - When o usuário abre o campo categoria no formulário de nova despesa
  - Then aparecem exatamente as 12 de despesa: Moradia, Contas da casa, Alimentação, Restaurantes, Transporte, Saúde, Educação, Lazer, Assinaturas, Vestuário, Presentes, Outras despesas
  - And no formulário de nova receita aparecem exatamente as 4 de receita: Salário, Renda extra, Rendimentos, Outras receitas

### Validações de valor
- **AC-08** Valor vazio (VL-01) [confirmed] (transactions-003)
  - Given o formulário de nova despesa com o valor vazio
  - When o usuário confirma
  - Then nada é gravado e aparece junto do valor "Informe o valor."
- **AC-09** Valor zero ou negativo (VL-02) [confirmed] (transactions-003; RL-01, transactions-002)
  - Given o formulário de nova despesa
  - When o usuário confirma com valor "0,00", e depois com valor "-10,00"
  - Then nos dois casos nada é gravado e aparece junto do valor "O valor deve ser maior que zero."
- **AC-10** Valor mínimo aceito [confirmed] (RL-01 e RL-02, transactions-002; VL-02, transactions-003)
  - Given o formulário de nova despesa
  - When o usuário confirma com valor "0,01"
  - Then o lançamento é gravado com valor 1 (centavo)
- **AC-11** Mais de duas casas decimais (VL-03) [confirmed] (transactions-003; RL-02, transactions-002)
  - Given o formulário de nova despesa
  - When o usuário confirma com valor "10,555"
  - Then nada é gravado, o valor não é arredondado, e aparece junto do valor "Use no máximo duas casas decimais."
- **AC-12** Teto de valor (VL-04) [confirmed] (transactions-003)
  - Given o formulário de nova despesa
  - When o usuário confirma com valor "1.000.000,00"
  - Then o lançamento é gravado com valor 100000000
  - And com valor "1.000.000,01" nada é gravado e aparece junto do valor "Valor acima do permitido. Confira o número digitado."

### Validações de data
- **AC-13** Data vazia (VL-05) [confirmed] (transactions-003)
  - Given o formulário de nova despesa
  - When o usuário apaga a data e confirma
  - Then nada é gravado e aparece junto da data "Informe a data."
- **AC-14** Data inválida (VL-06) [confirmed] (transactions-003)
  - Given o formulário de nova despesa
  - When o usuário informa a data 31/02/2026 e confirma
  - Then nada é gravado e aparece junto da data "Data inválida."
- **AC-15** Limite de 30 dias no futuro (VL-07) [confirmed] (transactions-003; RL-03, transactions-002)
  - Given hoje é 27/11/2026 no horário de Brasília
  - When o usuário confirma com data 27/12/2026
  - Then o lançamento é gravado
  - And com data 28/12/2026 nada é gravado e aparece junto da data "A data não pode passar de 30 dias a partir de hoje."
- **AC-16** Passado sem limite [confirmed] (RL-03, transactions-002)
  - Given o formulário de nova receita
  - When o usuário confirma com data 15/03/2010
  - Then o lançamento é gravado com data 15/03/2010
- **AC-30** "Hoje" no horário de Brasília [confirmed] (RL-03, transactions-002; VL-07, transactions-003; resposta do usuário, 2026-11-27, revisão da v1, item 6)
  - Given o relógio marca 28/11/2026 02:30 em UTC, que é 27/11/2026 23:30 no horário de Brasília (America/Sao_Paulo), e o navegador está configurado em qualquer outro fuso (por exemplo, UTC)
  - When o usuário abre o formulário de nova despesa
  - Then o campo data vem com 27/11/2026
  - And ao confirmar com data 27/12/2026 o lançamento é gravado; com data 28/12/2026, nada é gravado e aparece junto da data "A data não pode passar de 30 dias a partir de hoje."
  - And uma requisição enviada direto ao servidor nesse mesmo instante, com data 28/12/2026, também é recusada com essa mensagem

### Validações de descrição, categoria, forma, responsável e observação
- **AC-17** Descrição curta (VL-08) [confirmed] (transactions-003; seção 2.2, transactions-002)
  - Given o formulário de nova despesa
  - When o usuário confirma com descrição "ab"
  - Then nada é gravado e aparece junto da descrição "A descrição deve ter pelo menos 3 caracteres."
  - And com descrição "abc" o lançamento é gravado
- **AC-18** Descrição longa (VL-09) [confirmed] (transactions-003; seção 2.2, transactions-002)
  - Given o formulário de nova despesa
  - When o usuário confirma com uma descrição de 121 caracteres
  - Then nada é gravado e aparece junto da descrição "A descrição deve ter no máximo 120 caracteres."
  - And com uma descrição de exatamente 120 caracteres o lançamento é gravado
- **AC-31** Espaços no início e no fim da descrição [confirmed] (VL-08 e VL-09, transactions-003; resposta do usuário, 2026-11-27, revisão da v1, item 7)
  - Given o formulário de nova despesa
  - When o usuário confirma com descrição "  ab  " (2 espaços, "ab", 2 espaços)
  - Then nada é gravado e aparece junto da descrição "A descrição deve ter pelo menos 3 caracteres."
  - And com descrição "   " (só 3 espaços) nada é gravado e aparece a mesma mensagem
  - And com descrição de 120 caracteres sem espaços nas pontas, mais 1 espaço no início e 1 no fim (122 no total), o lançamento é gravado
  - And com descrição " Padaria " o lançamento é gravado com descrição "Padaria" [confirmed] (resposta do usuário, 2026-11-27, revisão da v2: "As duas suposições estão confirmadas.")
  - And espaços no meio da descrição não mudam: "Mercado  da semana" (2 espaços no meio) é gravada assim [confirmed] (resposta do usuário, 2026-11-27, revisão da v2: "As duas suposições estão confirmadas.")
- **AC-19** Categoria vazia (VL-10) [confirmed] (transactions-003)
  - Given o formulário de nova receita sem categoria escolhida
  - When o usuário confirma
  - Then nada é gravado e aparece junto da categoria "Escolha uma categoria."
- **AC-20** Categoria incompatível, verificada no servidor (VL-11) [confirmed] (transactions-003, VL-11 e seção 6.3 regra 3; RL-07, transactions-002)
  - Given uma requisição de gravação enviada direto ao servidor, sem passar pelo formulário, com tipo receita e categoria DES-ALI (Alimentação)
  - When o servidor a recebe
  - Then nada é gravado e a resposta traz, para a categoria, "Esta categoria não pode ser usada neste tipo de lançamento."
- **AC-21** Despesa sem forma de pagamento (VL-12) [confirmed] (transactions-003)
  - Given o formulário de nova despesa sem forma de pagamento escolhida
  - When o usuário confirma
  - Then nada é gravado e aparece junto da forma de pagamento "Escolha a forma de pagamento."
- **AC-22** Receita não guarda forma de pagamento [inferred] (de RL-04, transactions-002: "esses campos ficam vazios")
  - Given uma requisição enviada direto ao servidor com tipo receita e forma de pagamento "Pix"
  - When o servidor a recebe e os demais campos são válidos
  - Then a receita é gravada com forma de pagamento vazia
- **AC-23** Responsável vazio [confirmed] (seção 2.2, transactions-002; resposta do usuário, 2026-11-27, revisão da v1, item 1)
  - Given o formulário de nova despesa, aberto sem mexer no responsável
  - When o usuário confirma
  - Then nada é gravado e aparece junto do responsável "Escolha o responsável."
  - And uma requisição enviada direto ao servidor sem responsável é recusada com a mesma mensagem [inferred] (de transactions-003, seção 6.3 regra 3)
- **AC-24** Observação opcional e limite [confirmed] (seção 2.2, transactions-002; resposta do usuário, 2026-11-27, revisão da v1, item 2)
  - Given o formulário de nova despesa
  - When o usuário confirma com observação vazia, e depois com observação de exatamente 500 caracteres
  - Then os dois lançamentos são gravados, o segundo com a observação completa
  - And com observação de 501 caracteres nada é gravado e aparece junto da observação "A observação deve ter no máximo 500 caracteres."

### Regras gerais das mensagens
- **AC-25** Todas as mensagens de uma vez, junto do campo, dados mantidos [confirmed] (transactions-003, seção 6.3 regras 1, 2 e 4)
  - Given o formulário de nova despesa com valor vazio, descrição "ab", categoria vazia, responsável vazio, data 27/11/2026, forma "Débito" e observação "teste"
  - When o usuário confirma
  - Then nada é gravado; aparecem ao mesmo tempo, cada uma junto do seu campo, "Informe o valor.", "A descrição deve ter pelo menos 3 caracteres.", "Escolha uma categoria." e "Escolha o responsável."; nenhuma janela separada é aberta; os campos continuam com "ab", 27/11/2026, "Débito" e "teste"
- **AC-26** Servidor valida de novo [confirmed] (transactions-003, seção 6.3 regra 3)
  - Given uma requisição de gravação enviada direto ao servidor com tipo despesa, valor "0,00" e descrição "ab"
  - When o servidor a recebe
  - Then nada é gravado e a resposta traz as duas mensagens: "O valor deve ser maior que zero." e "A descrição deve ter pelo menos 3 caracteres."

### Duplicados
- **AC-27** Aviso de duplicado e confirmação [confirmed] (TRA-R07; transactions-002, RL-12 e fluxo 6b)
  - Given às 10:00:00 foi gravada uma despesa de "50,00", data 27/11/2026, descrição "Padaria", responsável Otto
  - When às 10:01:59 o usuário confirma outra despesa de "50,00", data 27/11/2026, descrição "Padaria", responsável Otto
  - Then o sistema não grava ainda e pergunta "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?"
  - And se o usuário confirmar, o segundo lançamento é gravado e aparece "Despesa registrada."
- **AC-28** Duplicado recusado [confirmed] (transactions-002, fluxo 6b)
  - Given a mesma situação do AC-27, com a pergunta na tela
  - When o usuário não confirma
  - Then nada é gravado e o sistema volta ao formulário; o formulário mantém os dados digitados [inferred] (de transactions-003, seção 6.3 regra 4)
- **AC-29** Não é duplicado [confirmed] (transactions-002, RL-12)
  - Given a despesa das 10:00:00 do AC-27
  - When o usuário confirma às 10:02:01 a mesma despesa, ou às 10:01:00 a mesma despesa com responsável Luana
  - Then nos dois casos o lançamento é gravado direto, sem a pergunta de duplicado
- **AC-32** Duplicado ignora espaços nas pontas e maiúsculas [confirmed] (RL-12, transactions-002; resposta do usuário, 2026-11-27, revisão da v1, item 7)
  - Given a despesa das 10:00:00 do AC-27, com descrição "Padaria"
  - When às 10:01:00 o usuário confirma a mesma despesa com descrição "padaria " (minúsculas e um espaço no fim), e, em outro teste, com descrição "  PADARIA"
  - Then nos dois casos o sistema não grava ainda e mostra "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?"
  - And com descrição "Padaria Central" às 10:01:00 o lançamento é gravado direto, sem a pergunta

### Lista do mês após gravar
- **AC-33** Lista do mês do lançamento gravado [confirmed] (TRA-R06; transactions-002, seção 2.4 passo 8; resposta do usuário, 2026-11-27, revisão da v1, item 5)
  - Given já existem a receita "Salário de outubro" (data 05/10/2026) e a despesa "Padaria" (data 20/11/2026, "50,00", Alimentação, Otto)
  - When o usuário grava a despesa do AC-01
  - Then aparece "Despesa registrada." e a lista de novembro de 2026, com exatamente dois lançamentos, nesta ordem: "Mercado da semana" (27/11) e "Padaria" (20/11); "Salário de outubro" não aparece (ordem: resposta do usuário, 2026-11-27, revisão da v2, item 8)
  - And cada linha mostra data, tipo, descrição, categoria, responsável e valor; para o lançamento novo: 27/11/2026, Despesa, "Mercado da semana", "Alimentação", Luana, R$ 1.234,56 [inferred] (formato do valor em reais com duas casas, de RL-02, transactions-002)
  - And a lista não oferece visões Otto/Luana/Casal nem filtros
- **AC-34** Lista de outro mês [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 5: "do mês da data do lançamento gravado", na sugestão aceita)
  - Given hoje é 27/11/2026
  - When o usuário grava a receita do AC-16, com data 15/03/2010
  - Then aparece "Receita registrada." e a lista mostra os lançamentos de março de 2010, incluindo essa receita, e nenhum lançamento de novembro de 2026
- **AC-35** Ordem da lista do mês [confirmed] (resposta do usuário, 2026-11-27, revisão da v2, item 8, aceitando a sugestão da pergunta 8)
  - Given hoje é 27/11/2026 e, em novembro de 2026, já existem: a receita "Salário de novembro" (data 05/11/2026, registrada às 08:00), a despesa "Farmácia" (data 27/11/2026, registrada às 09:00) e a despesa "Padaria" (data 20/11/2026, registrada às 10:30, depois da "Farmácia")
  - When às 11:00 o usuário grava a despesa do AC-01 ("Mercado da semana", data 27/11/2026)
  - Then a lista de novembro de 2026 mostra, de cima para baixo: "Mercado da semana" (27/11), "Farmácia" (27/11), "Padaria" (20/11), "Salário de novembro" (05/11)
  - And "Padaria", mesmo registrada depois da "Farmácia", fica abaixo dela, porque a data vem antes da hora de registro

## Mensagens e textos
| Código | Texto | Chunk |
|---|---|---|
| Sucesso despesa | "Despesa registrada." | transactions-002 |
| Sucesso receita | "Receita registrada." | transactions-002 |
| Duplicado (RL-12) | "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?" | transactions-002 |
| VL-01 | "Informe o valor." | transactions-003 |
| VL-02 | "O valor deve ser maior que zero." | transactions-003 |
| VL-03 | "Use no máximo duas casas decimais." | transactions-003 |
| VL-04 | "Valor acima do permitido. Confira o número digitado." | transactions-003 |
| VL-05 | "Informe a data." | transactions-003 |
| VL-06 | "Data inválida." | transactions-003 |
| VL-07 | "A data não pode passar de 30 dias a partir de hoje." | transactions-003 |
| VL-08 | "A descrição deve ter pelo menos 3 caracteres." | transactions-003 |
| VL-09 | "A descrição deve ter no máximo 120 caracteres." | transactions-003 |
| VL-10 | "Escolha uma categoria." | transactions-003 |
| VL-11 | "Esta categoria não pode ser usada neste tipo de lançamento." | transactions-003 |
| VL-12 | "Escolha a forma de pagamento." | transactions-003 |
| Responsável vazio (sem código) | "Escolha o responsável." | nenhum chunk: resposta do usuário, 2026-11-27, revisão da v1, item 1 |
| Observação acima de 500 (sem código) | "A observação deve ter no máximo 500 caracteres." | nenhum chunk: resposta do usuário, 2026-11-27, revisão da v1, item 2 |
| Ações | "Nova despesa" | transactions-002 |
| Nomes das categorias | Os 16 nomes da tabela 3.2, como estão (ex.: "Contas da casa", "Outras receitas") | categories-001 |

## Telas
- **Entrada:** ações "Nova despesa" e "Nova receita". [confirmed] para "Nova despesa" (transactions-002, seção 2.4 passo 1); [inferred] para "Nova receita" (de transactions-002, seção 2.5, "segue o mesmo fluxo"). Onde ficam é decisão do protótipo.
- **Formulário de nova despesa:** campos valor (em reais, duas casas), data (vem com hoje, no horário de Brasília), descrição, categoria (só as 12 de despesa), responsável (abre vazio; Otto ou Luana), forma de pagamento (Dinheiro, Débito, Pix) e observação (opcional); ação confirmar. [confirmed] (transactions-002, seções 2.2 e 2.4; categories-001; resposta do usuário, 2026-11-27, itens 2, 3 e 4; resposta do usuário, 2026-11-27, revisão da v1, itens 1 e 6)
- **Formulário de nova receita:** os mesmos campos, sem forma de pagamento; categoria só com as 4 de receita. [confirmed] (transactions-002, RL-04, RL-07 e seção 2.5; categories-001)
- **Erros:** cada mensagem aparece junto do seu campo, todas de uma vez, sem janela separada; os dados digitados ficam no formulário. [confirmed] (transactions-003, seção 6.3)
- **Pergunta de duplicado:** mostra o texto do RL-12 com duas escolhas, registrar mesmo assim ou voltar ao formulário. [confirmed] (transactions-002, fluxo 6b)
- **Após gravar:** mostra a mensagem de sucesso e vai para a lista de lançamentos do mês da data do lançamento gravado. [confirmed] (transactions-002, seção 2.4 passo 8; resposta do usuário, 2026-11-27, revisão da v1, item 5)
- **Lista do mês:** lista simples, com uma linha por lançamento do mês: data, tipo, descrição, categoria, responsável e valor; sem visões Otto/Luana/Casal e sem filtros. [confirmed] (resposta do usuário, 2026-11-27, revisão da v1, item 5). Ordem das linhas: data mais recente primeiro; na mesma data, o último registrado primeiro. [confirmed] (resposta do usuário, 2026-11-27, revisão da v2, item 8)
- **Visual:** minimalista, preto e laranja; sem design system. [confirmed] (context.md, Layout e design)

## Respostas do usuário
- 2026-11-27 · Perguntas da triagem (PRD, categorias, responsável, divisão da demanda) → "1. O PRD vale como está para esta demanda. 2. Só as 16 categorias padrão, já carregadas. 3. Sim, por enquanto o responsável é escolha manual entre Otto e Luana. 4. Sim, divide: cartão e parcelas ficam para a 0002. A 0001 é receita e despesa em dinheiro, débito e Pix." (request.md, Mensagens posteriores)
- 2026-11-27 · Perguntas em aberto 1 a 7 da spec v1 (responsável vazio, mensagem da observação, quem digitou, seção 6.2, lista do mês, fuso horário, espaços e maiúsculas na descrição) → "1. Abre vazio, com a mensagem 'Escolha o responsável.'. 2. Use 'A observação deve ter no máximo 500 caracteres.'. 3. Não guardar agora. 4. A seção 6.2 está no chunk credit-cards-003: são as validações do cartão, não valem para esta demanda. 5. Lista simples do mês, como você sugeriu. 6. Horário de Brasília. 7. Sim, tira os espaços e ignora maiúsculas na checagem de duplicado." (citada nesta spec como "resposta do usuário, 2026-11-27, revisão da v1, item N")
- 2026-11-27 · Pergunta em aberto 8 da spec v2 (ordem da lista do mês) e as duas suposições `[inferred]` do AC-31 (descrição gravada sem os espaços das pontas; espaços do meio mantidos) → "8. Data mais recente primeiro, como você sugeriu. As duas suposições estão confirmadas. Pode ir para o portão." (citada nesta spec como "resposta do usuário, 2026-11-27, revisão da v2")

## Perguntas em aberto
- [x] 1. Responsável: o formulário abre com o campo vazio (obrigando a escolher) ou já com um nome? E qual mensagem mostrar quando o responsável fica vazio? → respondida em 2026-11-27: abre vazio, mensagem "Escolha o responsável." (AC-05, AC-23)
- [x] 2. Qual mensagem usar para observação com mais de 500 caracteres? → respondida em 2026-11-27: "A observação deve ter no máximo 500 caracteres." (AC-24)
- [x] 3. O sistema deve guardar também quem digitou o lançamento, além do responsável (RL-08)? → respondida em 2026-11-27: não guardar agora (Fora do escopo)
- [x] 4. A seção 6.2 do manual tem regras que valem para registrar lançamentos? → respondida em 2026-11-27: está em credit-cards-003, validações do cartão, não valem para esta demanda (Fora do escopo)
- [x] 5. O que a lista de lançamentos do mês mostra agora, e de qual mês? → respondida em 2026-11-27: lista simples do mês, como sugerido (AC-33, AC-34)
- [x] 6. Qual fuso horário define "hoje"? → respondida em 2026-11-27: horário de Brasília (AC-30)
- [x] 7. Como tratar espaços e maiúsculas na descrição? → respondida em 2026-11-27: sim, tirar os espaços e ignorar maiúsculas na checagem de duplicado (AC-31, AC-32)
- [x] 8. Em que ordem a lista do mês mostra os lançamentos? → respondida em 2026-11-27: data mais recente primeiro; na mesma data, o último registrado primeiro, como sugerido (AC-35)
