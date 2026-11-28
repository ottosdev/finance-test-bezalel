---
demand: 0006-filter-person-view
modules: [transactions]
updated: 2026-11-28
version: 2
approved: true
approved_on: 2026-11-28
chunks: [transactions-001, transactions-002, dashboard-001]
---

# 0006 · Filtrar a lista do mês pela visão Otto, Luana ou Casal: spec

## Resumo
Na lista de lançamentos do mês, o usuário escolhe a visão "Otto", "Luana" ou "Casal". "Otto" e "Luana" mostram só os lançamentos em que a pessoa é a responsável; "Casal" mostra todos, a soma das duas. É o único filtro da lista nesta versão. A lista abre em "Casal"; a visão escolhida se mantém ao registrar, recarregar e trocar de mês; se um lançamento novo ficaria fora da visão, a lista passa para "Casal" e destaca a linha nova com a mensagem. [confirmed] (request.md; prd.md, TRA-R10 e "Quem usa"; transactions-001, seção 1.3; decisão 0013; respostas do usuário de 2026-11-28)

## No escopo
- Escolher a visão "Otto", "Luana" ou "Casal" na lista do mês (`/lancamentos/AAAA-MM`). [confirmed] (prd.md, TRA-R10; transactions-001, seção 1.3; status.md, "O que existe")
- A visão filtra as linhas pelo responsável do lançamento (RL-08), não por quem digitou. [confirmed] (transactions-002, RL-08; decisão 0003)
- "Casal" mostra todos os lançamentos do mês: a soma de "Otto" e "Luana". [confirmed] (transactions-001, seção 1.3; prd.md, "Quem usa")
- Dentro de cada visão, a ordem continua a da decisão 0007: data mais recente primeiro; na mesma data, o último registrado primeiro. [confirmed] (prd.md, TRA-R09; decisão 0007)
- O filtro vale para o que a lista mostra hoje: receitas e despesas em dinheiro, débito ou Pix do mês, com as colunas atuais. [confirmed] (status.md, TRA-R09 partial e "O que existe")
- Sem escolha feita, a lista abre na visão "Casal". [confirmed] (resposta 1 do usuário, 2026-11-28)
- A visão escolhida se mantém depois de registrar um lançamento, ao recarregar a página e ao ir para a lista de outro mês; abrir o app de novo pelo endereço inicial começa em "Casal". [confirmed] (resposta 2 do usuário, 2026-11-28: "Sim nos três casos", aceitando a sugestão inteira)
- Se o lançamento registrado tem um responsável fora da visão escolhida, a lista passa para "Casal" e destaca a linha nova junto da mensagem de sucesso. [confirmed] (resposta 3 do usuário, 2026-11-28)
- Visão sem lançamentos no mês: só o cabeçalho da tabela, sem texto. [confirmed] (resposta 5 do usuário, 2026-11-28)

## Fora do escopo
- Outros filtros (categoria, tipo, forma de pagamento): fora desta versão. [confirmed] (prd.md, "Fora do escopo"; decisão 0013)
- Totais por visão (receitas, despesas, saldo) na lista: não nesta demanda; os totais por visão estão descritos para o painel. [confirmed] (resposta 4 do usuário, 2026-11-28; prd.md, TRA-R09 e TRA-R10; dashboard/index.md, resumo de dashboard-001)
- Visões do painel (gastos por pessoa, fechamento do mês): ficam no módulo dashboard, `not-started`. [inferred] (dashboard/index.md, resumo de dashboard-001; request.md, triagem)
- Cancelados com a marca "cancelado", parcelas "(2/10)" e navegação entre meses na lista: ainda não existem (TRA-R09 partial, TRA-R12 pending). Quando forem construídos, devem respeitar a visão escolhida. [confirmed] (status.md, TRA-R09 e TRA-R12; request.md, riscos)
- Visão padrão ligada ao usuário com login: não há login nem módulo auth com chunks; a regra ainda precisa ser escrita no módulo auth. [confirmed] (decisão 0001; prd.md, "Depende de outros módulos"; status.md, "Problemas conhecidos")
- Registrar quem digitou o lançamento. [confirmed] (decisão 0003; prd.md, "Fora do escopo")

## Regras de negócio
| Regra | O que significa nesta demanda | Chunk |
|---|---|---|
| Seção 1.3 | Três visões dos mesmos dados: "Otto", "Luana" e "Casal"; "Casal" é a soma das outras duas. | transactions-001 |
| Princípio 2 | O responsável não separa o dinheiro, só diz quem comprou ou recebeu: a visão filtra o que se vê, não cria contas separadas. | transactions-001 |
| RL-08 | A visão usa o responsável (quem comprou ou recebeu), não quem digitou. | transactions-002 |
| TRA-R09 / decisão 0007 | A ordem da lista não muda com a visão. | transactions-002 |
| TRA-R10 / decisão 0013 | A visão é o único filtro da lista. | transactions-001 |
| Resposta 1 (2026-11-28) | Visão padrão sem escolha: "Casal". | (usuário) |
| Resposta 2 (2026-11-28) | A visão se mantém ao registrar, recarregar e trocar de mês; abrir o app pelo endereço inicial volta a "Casal". | (usuário) |
| Resposta 3 (2026-11-28) | Lançamento novo fora da visão: a lista passa para "Casal" e destaca a linha nova com a mensagem. | (usuário) |

## Critérios de aceite

Dados usados nos critérios (hoje é 28/11/2026, horário de Brasília):

| Descrição | Tipo | Data | Registrado às | Categoria | Responsável | Valor |
|---|---|---|---|---|---|---|
| Aluguel | Despesa | 10/10/2026 | 10/10, 09:00 | Moradia | Otto | R$ 2.500,00 |
| Salário Otto | Receita | 05/11/2026 | 05/11, 08:00 | Salário | Otto | R$ 8.000,00 |
| Salário Luana | Receita | 05/11/2026 | 05/11, 08:05 | Salário | Luana | R$ 7.500,00 |
| Padaria | Despesa | 20/11/2026 | 20/11, 10:30 | Alimentação | Otto | R$ 50,00 |
| Farmácia | Despesa | 27/11/2026 | 27/11, 09:00 | Saúde | Luana | R$ 89,90 |
| Mercado da semana | Despesa | 27/11/2026 | 27/11, 11:00 | Alimentação | Luana | R$ 1.234,56 |

- **AC-01** Visão Otto [confirmed] (TRA-R10; transactions-001, seção 1.3; transactions-002, RL-08; decisão 0007)
  - Given os dados acima
  - When o usuário abre a lista de novembro de 2026 e escolhe a visão "Otto"
  - Then a lista mostra exatamente 2 lançamentos, de cima para baixo: "Padaria" (20/11) e "Salário Otto" (05/11)
  - And nenhum lançamento com responsável Luana aparece

- **AC-02** Visão Luana [confirmed] (TRA-R10; transactions-001, seção 1.3; transactions-002, RL-08; decisão 0007)
  - Given os dados acima
  - When o usuário escolhe a visão "Luana" na lista de novembro de 2026
  - Then a lista mostra exatamente 3 lançamentos, de cima para baixo: "Mercado da semana" (27/11), "Farmácia" (27/11) e "Salário Luana" (05/11)
  - And nenhum lançamento com responsável Otto aparece

- **AC-03** Visão Casal é a soma das duas [confirmed] (transactions-001, seção 1.3; prd.md, "Quem usa"; decisão 0007)
  - Given os dados acima
  - When o usuário escolhe a visão "Casal" na lista de novembro de 2026
  - Then a lista mostra exatamente 5 lançamentos (2 de Otto + 3 de Luana), de cima para baixo: "Mercado da semana" (27/11), "Farmácia" (27/11), "Padaria" (20/11), "Salário Luana" (05/11, registrado às 08:05) e "Salário Otto" (05/11, registrado às 08:00)

- **AC-04** A visão não muda as colunas nem os valores [inferred] (de TRA-R09 e da lista atual em status.md, "O que existe"; a visão só escolhe linhas, princípio 2 de transactions-001)
  - Given os dados acima e a visão "Luana" escolhida
  - When o usuário olha a linha "Mercado da semana"
  - Then a linha mostra 27/11/2026, Despesa, "Mercado da semana", "Alimentação", Luana, R$ 1.234,56, igual ao que mostra na visão "Casal"

- **AC-05** A visão não mistura meses [confirmed] (TRA-R09; status.md, "O que existe")
  - Given os dados acima e a visão "Otto" escolhida
  - When o usuário abre a lista de novembro de 2026
  - Then "Aluguel" (10/10/2026) não aparece
  - And na lista de outubro de 2026, na visão "Otto", "Aluguel" é o único lançamento

- **AC-06** Trocar de visão [inferred] (de TRA-R10: a visão é uma escolha do usuário na lista)
  - Given os dados acima e a visão "Otto" escolhida na lista de novembro de 2026
  - When o usuário escolhe "Casal"
  - Then a lista passa a mostrar os 5 lançamentos do AC-03, sem precisar registrar nem sair da lista
  - And a tela mostra claramente qual das três visões está escolhida

- **AC-07** Só as três visões, nenhum outro filtro [confirmed] (TRA-R10; decisão 0013; prd.md, "Fora do escopo"; resposta 4 do usuário, 2026-11-28)
  - Given a lista de qualquer mês
  - When o usuário procura como filtrar
  - Then só existem as opções "Otto", "Luana" e "Casal", nesta grafia; não há filtro por categoria, tipo ou forma de pagamento
  - And a lista não mostra totais de receitas, despesas ou saldo da visão

- **AC-08** Visão sem lançamentos [confirmed] (resposta 5 do usuário, 2026-11-28)
  - Given os dados acima
  - When o usuário escolhe a visão "Luana" na lista de outubro de 2026
  - Then nenhuma linha aparece; a tabela mostra só o cabeçalho, sem nenhum texto no lugar das linhas
  - And a escolha de visão continua na tela, com "Luana" marcada

- **AC-09** Visão ao abrir a lista [confirmed] (resposta 1 do usuário, 2026-11-28)
  - Given os dados acima e o usuário ainda não escolheu nenhuma visão
  - When abre `/` ou a lista de novembro de 2026
  - Then a lista abre na visão "Casal", marcada, com os 5 lançamentos do AC-03

- **AC-10** Visão mantida depois de registrar [confirmed] (resposta 2 do usuário, 2026-11-28; prd.md, TRA-R06)
  - Given a visão "Luana" escolhida na lista de novembro de 2026
  - When o usuário grava a despesa "Cinema" (28/11/2026, Lazer, responsável Luana, R$ 60,00)
  - Then aparece "Despesa registrada." e a lista de novembro de 2026 volta na visão "Luana", com 4 lançamentos e "Cinema" no topo

- **AC-11** Despesa registrada fora da visão escolhida [confirmed] (resposta 3 do usuário, 2026-11-28; prd.md, TRA-R06)
  - Given a visão "Otto" escolhida na lista de novembro de 2026
  - When o usuário grava a despesa "Cinema" (28/11/2026, Lazer, responsável Luana, R$ 60,00)
  - Then a lista de novembro de 2026 volta na visão "Casal", marcada, com 6 lançamentos e "Cinema" no topo
  - And a linha "Cinema" aparece destacada junto da mensagem "Despesa registrada."

- **AC-12** Receita registrada fora da visão escolhida [confirmed] (resposta 3 do usuário, 2026-11-28: vale para os dois sentidos da pergunta 3; prd.md, TRA-R06)
  - Given a visão "Luana" escolhida na lista de novembro de 2026
  - When o usuário grava a receita "Freela" (28/11/2026, Salário, responsável Otto, R$ 1.000,00)
  - Then a lista de novembro de 2026 volta na visão "Casal", marcada, com "Freela" no topo
  - And a linha "Freela" aparece destacada junto da mensagem "Receita registrada."

- **AC-13** Visão mantida ao recarregar e ao trocar de mês [confirmed] (resposta 2 do usuário, 2026-11-28)
  - Given a visão "Otto" escolhida na lista de novembro de 2026
  - When o usuário recarrega a página
  - Then a lista de novembro de 2026 continua na visão "Otto", com os 2 lançamentos do AC-01
  - And quando o usuário grava a despesa "Livro" (15/10/2026, Lazer, responsável Otto, R$ 40,00), a lista volta em outubro de 2026 na visão "Otto", com "Livro" e "Aluguel"

- **AC-14** Abrir o app de novo volta a "Casal" [confirmed] (resposta 2 do usuário, 2026-11-28: aceita a sugestão "abrir o app de novo começa na visão da pergunta 1")
  - Given o usuário escolheu a visão "Otto" na lista de novembro de 2026
  - When abre o app de novo pelo endereço inicial `/`
  - Then a lista abre na visão "Casal", com os 5 lançamentos do AC-03

- **AC-15** Lançamento fora da visão e em outro mês [inferred] (da combinação das respostas 2 e 3 do usuário, 2026-11-28)
  - Given a visão "Otto" escolhida na lista de novembro de 2026
  - When o usuário grava a despesa "Presente" (15/10/2026, Lazer, responsável Luana, R$ 120,00)
  - Then a lista volta em outubro de 2026 na visão "Casal", com "Presente" destacado junto da mensagem "Despesa registrada."

## Mensagens e textos
| Código | Texto | Chunk |
|---|---|---|
| Visão | "Otto" | transactions-001 |
| Visão | "Luana" | transactions-001 |
| Visão | "Casal" | transactions-001 |
| Sucesso (já existe) | "Despesa registrada." | transactions-002 |
| Sucesso (já existe) | "Receita registrada." | transactions-002 |

## Telas
- **Lista do mês (`/lancamentos/AAAA-MM`):** além do que já mostra (título do mês, "Nova despesa", "Nova receita" e a tabela com data, tipo, descrição, categoria, responsável e valor), oferece a escolha entre "Otto", "Luana" e "Casal", com a visão atual marcada. Ao escolher, a tabela mostra só os lançamentos daquela visão, na mesma ordem. [confirmed] (TRA-R10; transactions-001, seção 1.3; status.md, "O que existe") Abre em "Casal" sem escolha feita; mantém a visão ao recarregar e ao trocar de mês; visão sem lançamentos mostra só o cabeçalho da tabela, sem texto; não mostra totais. [confirmed] (respostas 1, 2, 4 e 5 do usuário, 2026-11-28)
- **Formulários de nova despesa e nova receita:** não mudam; depois de gravar, voltam para a lista do mês como hoje (TRA-R06), na visão escolhida, ou em "Casal" com a linha nova destacada junto da mensagem se o responsável estiver fora da visão. [confirmed] (prd.md, TRA-R06; transactions-002, seção 2.4 passo 8; respostas 2 e 3 do usuário, 2026-11-28)

## Mudanças no conhecimento
- Nenhuma (kind: feature). Na entrega, o status de transactions deve passar TRA-R10 para `done` ou `partial`, e as respostas 1 a 3 viram decisões novas em `bezalel/decisions/` (visão padrão "Casal"; visão mantida ao registrar, recarregar e trocar de mês; troca para "Casal" quando o lançamento novo fica fora da visão). [inferred] (bezalel-core, princípio 4)

## Respostas do usuário
- 2026-11-28, às perguntas 1 a 5 da spec v1:
  > [teste da Fase 8, respostas simuladas] Aceito as 5 sugestões do analista: 1. Casal. 2. Sim nos três casos. 3. Muda para Casal e destaca a linha nova com a mensagem. 4. Não. 5. Só o cabeçalho, sem texto.

## Perguntas em aberto
- [x] 1. Com qual visão a lista abre quando o usuário ainda não escolheu nenhuma (sem login)? Resposta: "Casal". (AC-09)
- [x] 2. A visão escolhida se mantém depois de registrar um lançamento, ao recarregar a página e ao ir para a lista de outro mês? E ao abrir o app de novo pelo endereço inicial? Resposta: sim nos três casos; abrir o app de novo começa em "Casal" (sugestão aceita). (AC-10, AC-13, AC-14)
- [x] 3. Se o usuário está na visão "Otto" e registra um lançamento com responsável Luana (ou o contrário), o que a lista faz? Resposta: muda para "Casal" e destaca a linha nova com a mensagem. (AC-11, AC-12, AC-15)
- [x] 4. A lista deve mostrar totais da visão? Resposta: não. (Fora do escopo; AC-07)
- [x] 5. O que a lista mostra quando a visão escolhida não tem lançamentos no mês? Resposta: só o cabeçalho, sem texto. (AC-08)
