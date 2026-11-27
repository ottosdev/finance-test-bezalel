---
module: transactions
name: Lançamentos
updated: 2026-11-27
approved: true
approved_on: 2026-11-27
chunks: [transactions-001, transactions-002, transactions-003, transactions-004, transactions-005, credit-cards-001, credit-cards-002, credit-cards-003, dashboard-001, categories-001]
---

# Lançamentos: PRD

## Objetivo
- Registrar receitas e despesas do caixa único do casal, com valor, data, descrição, categoria e responsável (Otto ou Luana), para saber a qualquer momento quanto entrou e quanto saiu, separado por pessoa ou somado. [confirmed] (context.md; transactions-001, seção 1.1 e princípios 1 e 2)

## Quem usa
- Otto e Luana: lançam, editam e cancelam lançamentos com as mesmas permissões, dentro da conta compartilhada. [confirmed] (transactions-001, seção 1.3)
- Visões "Otto", "Luana" e "Casal": mostram os mesmos lançamentos filtrados pelo responsável; "Casal" é a soma das outras duas. [confirmed] (transactions-001, seção 1.3; context.md, Público)

## Requisitos

| Id | Requisito | Evidência |
|---|---|---|
| TRA-R01 | O usuário pode registrar uma despesa com os campos da tabela 2.2 (tipo, valor, data, descrição, categoria, responsável, forma de pagamento, cartão e parcelas quando for cartão, observação). | [confirmed] (transactions-002, seções 2.2 e 2.4) |
| TRA-R02 | O usuário pode registrar uma receita, sem forma de pagamento, cartão nem parcelas. | [confirmed] (transactions-002, RL-04 e seção 2.5) |
| TRA-R03 | O formulário de nova despesa abre com a data de hoje e 1 parcela. Responsável: enquanto não houver login, o campo abre vazio; quando houver login, abre com o usuário que está usando o sistema. | [confirmed] (transactions-002, seção 2.4 passo 2; resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, item 1; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 3) |
| TRA-R04 | O usuário pode indicar como responsável qualquer um dos dois, independentemente de quem digita o lançamento. | [confirmed] (transactions-002, RL-08) |
| TRA-R05 | O sistema valida cada campo conforme VL-01 a VL-17, com as mensagens exatas da tabela, e também responsável vazio ("Escolha o responsável.") e observação acima de 500 caracteres ("A observação deve ter no máximo 500 caracteres."); as mensagens aparecem junto do campo, todas de uma vez, no navegador e de novo no servidor, mantendo os dados digitados. | [confirmed] (transactions-003, seções 6.1 e 6.3; transactions-002, seção 2.2; resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, itens 1 e 2; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 2) |
| TRA-R06 | Ao gravar, o sistema mostra "Despesa registrada." ou "Receita registrada." e volta para a lista de lançamentos do mês. | [confirmed] (transactions-002, seção 2.4 passo 8 e seção 2.5) |
| TRA-R07 | O sistema avisa sobre um possível duplicado (RL-12) e só grava o segundo lançamento depois da confirmação do usuário. | [confirmed] (transactions-002, RL-12 e fluxo 6b) |
| TRA-R08 | Uma despesa no cartão gera as parcelas e as distribui nas faturas, por meio do módulo de cartões. | [confirmed] (transactions-002, seção 2.4 passo 7; credit-cards-001, credit-cards-002) |
| TRA-R09 | O usuário pode ver a lista de lançamentos do mês; cada parcela de compra no cartão aparece no mês do vencimento da sua fatura como "Descrição (2/10)", e a compra original aparece como um único lançamento com o valor total e "em N parcelas". Os cancelados aparecem na lista com a marca "cancelado". Ordem: data mais recente primeiro; na mesma data, o último registrado primeiro. | [confirmed] (transactions-002, seção 2.4 passo 8 e RL-10; credit-cards-002, seção 5.4; resposta do usuário em 2026-11-27 na demanda 0001, revisão da v2, item 8; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, itens 2 e 12) |
| TRA-R10 | O usuário pode filtrar os lançamentos pela visão Otto, Luana ou Casal; é o único filtro da lista nesta versão. | [confirmed] (transactions-001, seção 1.3; knowledge/index.md, propósito do módulo aprovado no init; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 12) |
| TRA-R11 | O usuário pode editar um lançamento enquanto o mês da data dele não estiver fechado. Se a categoria do lançamento foi desativada, ela pode ser mantida na edição; ao trocar a categoria, só as ativas aparecem para escolha. | [confirmed] (transactions-002, RL-09; dashboard-001, FM-05; categories-001, RC-04; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 11) |
| TRA-R12 | O usuário pode cancelar um lançamento de mês não fechado informando o motivo; o sistema registra data, quem cancelou e o motivo, tira o lançamento de todas as somas e o mantém visível no histórico com a marca "cancelado". O motivo é obrigatório, com até 500 caracteres. Os espaços do início e do fim são tirados antes de validar e não são gravados, como na descrição; um motivo só com espaços conta como vazio. Motivo vazio mostra "Informe o motivo do cancelamento."; motivo acima de 500 caracteres mostra "O motivo deve ter no máximo 500 caracteres.". Enquanto não houver login, o formulário de cancelamento pede quem está cancelando (Otto ou Luana), e esse campo é obrigatório, como o responsável. Esse campo vazio mostra "Escolha quem está cancelando.". | [confirmed] (transactions-001, princípio 4; transactions-002, RL-10; dashboard-001, FM-05; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 7; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v2, itens 13 e 14; resposta do usuário em 2026-11-27 na demanda 0003, item 3) |
| TRA-R13 | Cancelar uma compra parcelada cancela só as parcelas que ainda não estão em fatura fechada. | [confirmed] (transactions-002, RL-11) |
| TRA-R14 | O sistema recusa gravar um lançamento com data em mês fechado e orienta a registrar um ajuste no mês atual. Vale também para compra no cartão com parcelas em faturas ainda abertas. | [confirmed] (transactions-002, RL-09 e fluxo 7a; transactions-003, VL-17; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 9) |
| TRA-R15 | O usuário pode registrar um ajuste para corrigir um mês já fechado: é um lançamento comum no mês atual, com a marca "ajuste" e a referência ao mês fechado que corrige. Como o valor é sempre positivo, corrigir uma despesa lançada a mais é uma receita de ajuste, e corrigir uma receita lançada a mais é uma despesa de ajuste. | [confirmed] (transactions-002, RL-01 e RL-09; transactions-005, "Ajuste"; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 4) |
| TRA-R16 | O usuário pode usar "Repetir do mês anterior": escolhe lançamentos do mês anterior, revisa os valores e confirma; as cópias vão para o mesmo dia no mês atual e são lançamentos independentes. Se o dia não existe no mês atual (por exemplo, 31 copiado para fevereiro), a cópia vai para o último dia do mês atual. | [confirmed] (transactions-004, LR-02 e LR-03; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 5) |
| TRA-R17 | O usuário pode editar o valor ou o número de parcelas de uma compra parcelada; só as parcelas fora de fatura fechada são recalculadas, nas regras do módulo de cartões. | [confirmed] (credit-cards-002, PA-07 a PA-09) |
| TRA-R18 | Ao registrar uma despesa no cartão que tem limite informado, o sistema avisa "Esta compra passa do limite do cartão." quando a compra fizer o comprometido passar do limite, mas grava a compra mesmo assim. | [confirmed] (credit-cards-001, seção 4.6; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 10) |
| TRA-R19 | Em uma compra parcelada, o usuário pode editar descrição, categoria, responsável e observação, e a mudança vale para todas as parcelas. Cartão e data não podem ser editados: para mudá-los, o usuário cancela a compra e a registra de novo. | [confirmed] (resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 8; dashboard-001, FM-02; credit-cards-001, CC-05 a CC-07) |

## Regras de negócio

### Valor e moeda

| Regra | Em resumo | Chunk |
|---|---|---|
| Princípio 3 | Nenhum valor é arredondado sem regra escrita; todo valor é guardado em centavos. | transactions-001 |
| Seção 1.4 | Só reais (BRL); compra em moeda estrangeira entra pelo valor em reais da fatura. | transactions-001 |
| RL-01 | Valor sempre positivo; o tipo define se entra ou sai. | transactions-002 |
| RL-02 | Valor informado com duas casas e guardado em centavos como inteiro. | transactions-002 |

### Campos e consistência

| Regra | Em resumo | Chunk |
|---|---|---|
| Seção 2.2 | Campos obrigatórios e opcionais, descrição de 3 a 120 caracteres, parcelas de 1 a 24, observação até 500 caracteres. | transactions-002 |
| RL-03 | Data até 30 dias no futuro; passado sem limite. "Hoje" é a data no horário de Brasília (America/Sao_Paulo), no navegador e no servidor. [confirmed] para o fuso (resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, item 6; na demanda 0002, revisão da v1, item 2) | transactions-002 |
| RL-04 | Receita não tem forma de pagamento nem cartão. | transactions-002 |
| RL-07 | Categoria compatível com o tipo (receita ou despesa). | transactions-002 |
| RC-04 | Categoria desativada não aparece na escolha de novos lançamentos, mas continua nos lançamentos antigos e nos relatórios. | categories-001 |
| RL-08 | Responsável é quem comprou ou recebeu, não quem digitou. | transactions-002 |
| VL-01 a VL-17 | Validações e mensagens exatas, incluindo teto de R$ 1.000.000,00 e parcela mínima de R$ 0,01. | transactions-003 |
| Seção 6.3 | Mensagens junto do campo, todas de uma vez, no navegador e no servidor, formulário mantém os dados. | transactions-003 |
| Descrição sem espaços nas pontas | Espaços do início e do fim não contam para os limites de 3 e 120 caracteres e não são gravados; espaços do meio ficam como foram digitados. [confirmed] (resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, item 7, e revisão da v2; na demanda 0002, revisão da v1, item 2) | nenhum chunk |

### Saída do caixa

| Regra | Em resumo | Chunk |
|---|---|---|
| Princípio 1 | Caixa único do casal; não há contas pessoais. | transactions-001 |
| RL-05 | Despesa no cartão sai do caixa no vencimento da fatura em que cair. | transactions-002 |
| CC-05 a CC-07 | A fatura de cada parcela depende do dia da compra em relação ao fechamento do cartão. | credit-cards-001 |
| Seção 4.6 | Comprometido acima do limite gera aviso, mas não impede a compra. | credit-cards-001 |
| RL-06 | Despesa em dinheiro, débito ou Pix sai do caixa na data do lançamento. | transactions-002 |

### Edição, cancelamento e duplicados

| Regra | Em resumo | Chunk |
|---|---|---|
| Princípio 4 | Nada é apagado sem rastro. | transactions-001 |
| RL-09 | Edição só até o fechamento do mês; depois, ajuste no mês corrente. | transactions-002 |
| RL-10 | Cancelar em vez de apagar, com data, autor e motivo; cancelado fora das somas. | transactions-002 |
| RL-11 | Cancelar parcelada cancela só parcelas fora de fatura fechada. | transactions-002 |
| RL-12 | Mesmo valor, data, descrição e responsável em menos de 2 minutos é duplicado: avisar e pedir confirmação. Na descrição, ignorar espaços das pontas e maiúsculas/minúsculas. [confirmed] para a comparação da descrição (resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, item 7; na demanda 0002, revisão da v1, item 2) | transactions-002 |
| PA-07 a PA-09 | Edição de parcelada recalcula só parcelas fora de fatura fechada; a diferença vai para a primeira parcela aberta; não se reduz abaixo das parcelas já fechadas. | credit-cards-002 |
| FM-05 | Mês fechado não permite editar nem cancelar lançamentos com data nele. | dashboard-001 |
| FM-07 | Mês fechado só reabre se o seguinte não estiver fechado, com registro de quem, quando e por quê. | dashboard-001 |

### Recorrentes

| Regra | Em resumo | Chunk |
|---|---|---|
| LR-01 | Na primeira versão, recorrentes não são gerados automaticamente. | transactions-004 |
| LR-02 | "Repetir do mês anterior" copia os escolhidos para o mesmo dia do mês atual, com revisão antes de confirmar. | transactions-004 |
| LR-03 | Cópias são independentes do original. | transactions-004 |

## Depende de outros módulos
- auth: o registro exige usuário autenticado na conta do casal, e o formulário usa o usuário atual como responsável padrão. [confirmed] (transactions-002, seção 2.4 pré-condição e passo 2). O módulo auth ainda não tem chunks; enquanto não houver login, o responsável abre vazio e quem cancela um lançamento é escolhido no formulário de cancelamento (Otto ou Luana). [confirmed] (modules/auth/index.md; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 3, e revisão da v2, item 14)
- categories: todo novo lançamento usa uma categoria ativa, compatível com o tipo; categorias desativadas continuam nos lançamentos antigos e podem ser mantidas na edição. [confirmed] (transactions-002, seção 2.2 e RL-07; categories-001, RC-04; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 11)
- credit-cards: despesas no cartão escolhem um cartão ativo, geram parcelas, saem do caixa no vencimento da fatura e disparam o aviso de limite; edição e cancelamento de parceladas seguem as regras de parcelas. [confirmed] (transactions-002, RL-05, RL-11 e passo 7; transactions-003, VL-14; credit-cards-001, seção 4.6; credit-cards-002)
- dashboard: o fechamento do mês trava edição, cancelamento e novos lançamentos no mês fechado; a reabertura (FM-07) volta a liberar. [confirmed] (transactions-002, RL-09; transactions-003, VL-17; dashboard-001, FM-05 e FM-07)

## Fora do escopo
- Geração automática de lançamentos recorrentes, nesta versão; só "Repetir do mês anterior". [confirmed] (transactions-004, LR-01 e LR-04; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 1)
- Apagar lançamentos. [confirmed] (transactions-001, princípio 4; transactions-002, RL-10)
- Moedas diferentes de BRL. [confirmed] (transactions-001, seção 1.4)
- Contas ou caixas pessoais separados. [confirmed] (transactions-001, princípio 1; transactions-005, "Caixa")
- Fechar o mês e calcular faturas: ficam nos módulos dashboard e credit-cards. [inferred] (de knowledge/index.md, propósitos dos módulos, e dos chunks relacionados dashboard-001 e credit-cards-001)
- Validações do cadastro de cartão (seção 6.2 da fonte, VC-01 a VC-05): ficam no módulo credit-cards. [confirmed] (credit-cards-003; resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, item 4)
- Registrar quem digitou cada lançamento, nesta versão; rever quando o módulo auth existir. [confirmed] (resposta do usuário em 2026-11-27 na demanda 0001, revisão da v1, item 3; na demanda 0002, revisão da v1, item 6)
- Filtros da lista por categoria, tipo ou forma de pagamento, nesta versão. [confirmed] (resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 12)
- Editar cartão ou data de uma compra parcelada. [confirmed] (resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 8)

## Lacunas em aberto
- Nenhuma. A última (mensagem para "quem está cancelando" vazio, TRA-R12) foi respondida pelo usuário em 2026-11-27 na demanda 0003, item 3.
