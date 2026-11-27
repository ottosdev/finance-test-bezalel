---
demand: 0002-approve-transactions-prd
modules: [transactions, credit-cards, dashboard, categories, auth]
updated: 2026-11-27
version: 3
approved: true
approved_on: 2026-11-27
chunks: [transactions-001, transactions-002, transactions-003, transactions-004, transactions-005, credit-cards-001, credit-cards-002, credit-cards-003, dashboard-001, categories-001]
---

# 0002 · Revisar e aprovar o PRD de Lançamentos: spec

## Resumo
O PRD de Lançamentos (`knowledge/modules/transactions/prd.md`) é revisado, corrigido e completado com as respostas do usuário, até ficar pronto para o portão de aprovação. Nenhum código é escrito. A aprovação (`approved: true`) só acontece no portão, com o OK explícito do usuário. [confirmed] (request.md, "Como o usuário escreveu" e Triagem)

## No escopo
- Revisar TRA-R01 a TRA-R17 contra os chunks e corrigir o que estiver errado ou incompleto. [confirmed] (request.md, Triagem: "Requisitos do PRD envolvidos")
- Corrigir a tabela de requisitos: TRA-R13 e TRA-R14 em linhas próprias. [confirmed] (request.md, Riscos; prd.md antes da revisão, linha 34)
- Fechar as lacunas que um chunk ou uma resposta do usuário já responde, e manter abertas só as que nada responde. [confirmed] (handoffs/01-orchestrator.md, riscos 1 e 3)
- Incluir no PRD as regras de outros módulos que valem para lançamentos e que faltavam (credit-cards-001 seção 4.6; categories-001 RC-04). [confirmed] (credit-cards-001, seção 4.6; categories-001, RC-04)
- Levar ao PRD as respostas da 0001 como regras do módulo todo. [confirmed] (resposta do usuário em 2026-11-27, item 2)
- Levar ao PRD as respostas das 12 perguntas da v1 desta spec. [confirmed] (respostas do usuário em 2026-11-27, itens 1 a 12)
- Levar ao PRD as respostas das perguntas 13 e 14 da v2 desta spec. [confirmed] (resposta do usuário em 2026-11-27 à v2, itens 13 e 14)

## Fora do escopo
- Aprovar o PRD: só no portão, com OK explícito. [confirmed] (bezalel-core, princípio 2)
- Alterar status.md de transactions: não foi pedido; o módulo segue `not-started`. [confirmed] (request.md; modules/transactions/status.md)
- Fechar a lacuna de recorrentes em context.md: a resposta do item 1 a fecha, mas context.md está fora da pasta desta demanda e do PRD; fica com o orquestrador. [confirmed] (resposta do usuário em 2026-11-27, item 1; context.md, "Lacunas em aberto")
- Registrar decisões em `bezalel/decisions/` (ajuste, item 4; decisões da 0001 e itens 2, 3 e 6): acontece ao fechar a demanda. [confirmed] (resposta do usuário em 2026-11-27, item 4; handoffs/01-orchestrator.md, risco 5; bezalel-core, princípio 4)
- PRDs de credit-cards, dashboard, categories e auth: não são alterados. [confirmed] (request.md, Triagem: "nenhum PRD deles é alterado aqui")
- Chunks, fontes e índice de conhecimento: nunca mudam nesta demanda. [confirmed] (template spec.md, "Knowledge changes")
- Despesa no cartão com parcelas (proposta na 0001 como "0002-card-expense-installments"): o número 0002 agora é desta demanda; a de cartão ainda não foi aberta e terá outro número. [confirmed] (work/0001-register-transaction/request.md, "Mensagens posteriores"; instrução do orquestrador de 2026-11-27)

## Regras de negócio
| Regra | O que significa nesta demanda | Chunk |
|---|---|---|
| Seção 2.2, RL-01 a RL-12 | Base de TRA-R01 a TRA-R15; conferidas sem mudança de sentido. RL-01 define o sinal do ajuste (item 4); RL-10 exige "quem cancelou", que sem login é escolhido no formulário de cancelamento (item 14). [confirmed] | transactions-002 |
| VL-01 a VL-17, seção 6.3 | Base de TRA-R05; VL-17 vale também para compra no cartão (item 9). [confirmed] | transactions-003 |
| LR-01 a LR-04 | Recorrentes: só "Repetir do mês anterior" (item 1); dia inexistente vai para o último dia do mês (item 5). [confirmed] | transactions-004 |
| "Ajuste" | Definição do ajuste; a identificação vem do item 4. [confirmed] | transactions-005 |
| Princípios 1, 3 e 4; seções 1.3 e 1.4 | Base do objetivo, de quem usa e das regras de valor e moeda. [confirmed] | transactions-001 |
| Seção 4.6 | Aviso de limite ao registrar compra no cartão; TRA-R18, texto do item 10. [confirmed] | credit-cards-001 |
| CC-05 a CC-07 | Fatura de cada parcela; motivo de cartão e data não serem editáveis na parcelada (item 8). [confirmed] | credit-cards-001 |
| PA-07 a PA-09, seção 5.4 | Base de TRA-R09 e TRA-R17; sem mudança. [confirmed] | credit-cards-002 |
| VC-01 a VC-05 (seção 6.2) | Validações do cadastro de cartão; fecham a lacuna "seção 6.2" e entram no Fora do escopo do PRD. [confirmed] | credit-cards-003 |
| FM-02, FM-05, FM-07 | Base de TRA-R11, TRA-R12, TRA-R19 e da dependência com dashboard; sem mudança. [confirmed] | dashboard-001 |
| RC-04 | Categoria desativada fica nos lançamentos antigos e pode ser mantida na edição (item 11). [confirmed] | categories-001 |

## Critérios de aceite
Os critérios são verificações sobre `knowledge/modules/transactions/prd.md`.

- **AC-01** Cada requisito tem evidência [confirmed] (template prd.md, "Tag every item")
  - Given o PRD revisado
  - When se lê a coluna Evidência de cada linha de TRA-R01 a TRA-R19
  - Then as 19 linhas têm pelo menos uma marca [confirmed], [inferred] ou [gap]; toda marca [confirmed] cita um chunk ou uma resposta do usuário com data, demanda e item; toda marca [inferred] diz de onde foi deduzida
- **AC-02** `chunks` igual ao corpo [confirmed] (template prd.md, "Keep chunks")
  - Given o frontmatter do PRD
  - When se comparam os ids de `chunks` com os ids de chunk citados no corpo
  - Then as duas listas são exatamente: transactions-001, transactions-002, transactions-003, transactions-004, transactions-005, credit-cards-001, credit-cards-002, credit-cards-003, dashboard-001, categories-001; nenhum a mais, nenhum a menos
- **AC-03** Tabela de requisitos íntegra [confirmed] (request.md, Riscos: `|| TRA-R14`)
  - Given a tabela "Requisitos"
  - When se contam as linhas e as células
  - Then há 19 linhas, uma por id de TRA-R01 a TRA-R19, cada uma com exatamente 3 células; o texto `||` não aparece em nenhuma linha
- **AC-04** TRA-R14 em linha própria, valendo para cartão [confirmed] (transactions-002, RL-09 e fluxo 7a; transactions-003, VL-17; resposta do usuário em 2026-11-27, item 9)
  - Given a tabela "Requisitos"
  - When se procura TRA-R14
  - Then ele começa a própria linha, logo depois de TRA-R13, cita transactions-002 (RL-09 e fluxo 7a) e transactions-003 (VL-17), e diz que vale também para compra no cartão com parcelas em faturas abertas
- **AC-05** Lacuna da seção 6.2 fechada [confirmed] (credit-cards-003; modules/credit-cards/index.md)
  - Given a seção "Lacunas em aberto"
  - When se procura a pergunta sobre a seção 6.2
  - Then ela não está mais lá, e "Fora do escopo" tem a linha das validações do cadastro de cartão (VC-01 a VC-05) citando credit-cards-003
- **AC-06** Só as lacunas sem resposta ficam abertas [confirmed] (template prd.md, "Before writing a [gap]"; respostas do usuário em 2026-11-27, itens 1 a 14)
  - Given a seção "Lacunas em aberto"
  - When se contam as perguntas
  - Then há exatamente 1: a mensagem para o campo "quem está cancelando" vazio sem login; nenhuma das perguntas 1 a 14 continua lá (nem a do motivo acima de 500 caracteres, nem a de "quem cancelou" sem login)
- **AC-07** Responsável padrão sem conflito [confirmed] (transactions-002, seção 2.4 passo 2; resposta do usuário em 2026-11-27, item 3)
  - Given a linha TRA-R03
  - When se lê o responsável padrão
  - Then diz "abre vazio" enquanto não houver login e "abre com o usuário que está usando o sistema" quando houver; não há marca [gap] nessa linha
- **AC-08** Respostas da 0001 confirmadas para o módulo [confirmed] (resposta do usuário em 2026-11-27, item 2)
  - Given TRA-R05, TRA-R09, RL-03, RL-12 e a regra "Descrição sem espaços nas pontas"
  - When se lê a evidência do que veio da 0001
  - Then cada uma está marcada [confirmed] e cita a resposta da 0001 e a resposta do item 2 desta demanda, com data; nenhuma delas tem [inferred]
- **AC-09** Mensagens literais [confirmed] (transactions-002; resposta do usuário em 2026-11-27, itens 7, 10 e 13)
  - Given os textos entre aspas no PRD
  - When se compara cada um com o chunk ou a resposta citada
  - Then "Despesa registrada.", "Receita registrada." e "cancelado" estão iguais em transactions-002; "Escolha o responsável." e "A observação deve ter no máximo 500 caracteres." estão iguais na resposta da 0001 (revisão da v1, itens 1 e 2); "Informe o motivo do cancelamento." e "Esta compra passa do limite do cartão." estão iguais nas respostas desta demanda (itens 7 e 10); "O motivo deve ter no máximo 500 caracteres." está igual à sugestão do item 13 da v2, aceita pelo usuário
- **AC-10** Ajuste definido [confirmed] (transactions-005, "Ajuste"; transactions-002, RL-01; resposta do usuário em 2026-11-27, item 4)
  - Given a linha TRA-R15
  - When se lê como o ajuste é identificado
  - Then diz: lançamento comum no mês atual, marca "ajuste", referência ao mês fechado; despesa lançada a mais em outubro já fechado é corrigida com uma receita de ajuste em novembro que aponta para outubro; não há [gap] na linha
- **AC-11** Respostas que criam comportamento estão no PRD [confirmed] (respostas do usuário em 2026-11-27, itens 5, 7, 8, 11 e 12)
  - Given a tabela "Requisitos" e "Fora do escopo"
  - When se procura cada resposta
  - Then TRA-R16 diz que um lançamento de 31 de janeiro copiado para fevereiro de 2027 vai para 28 de fevereiro de 2027; TRA-R12 diz motivo obrigatório até 500 caracteres; TRA-R19 existe e diz que descrição, categoria, responsável e observação mudam todas as parcelas, e cartão e data não são editáveis; TRA-R11 diz que a categoria desativada pode ser mantida; TRA-R09 diz que os cancelados aparecem com "cancelado"; TRA-R10 diz que a visão por pessoa é o único filtro; "Fora do escopo" tem "quem digitou", filtros por categoria, tipo ou forma de pagamento, e edição de cartão ou data da parcelada
- **AC-12** Aprovação pendente [confirmed] (bezalel-core, princípio 2)
  - Given o frontmatter do PRD depois desta revisão
  - When se lê `approved` e `approved_on`
  - Then `approved: false` e `approved_on` vazio
- **AC-13** Nada fora do PRD mudou [confirmed] (agente analyst, "Knowledge demands")
  - Given os arquivos de conhecimento
  - When se compara o antes e o depois desta revisão
  - Then só `modules/transactions/prd.md` mudou; status.md, os índices, os chunks, as fontes, context.md e os arquivos de outros módulos estão iguais
- **AC-14** Nenhuma regra inventada [confirmed] (bezalel-core, princípio 1)
  - Given as linhas novas ou alteradas do PRD
  - When se procura a origem de cada uma
  - Then cada uma cita um chunk ou uma resposta do usuário; a mensagem para o campo "quem está cancelando" vazio não está escrita como regra nem com texto inventado, só como [gap]
- **AC-15** Motivo e autor do cancelamento definidos [confirmed] (resposta do usuário em 2026-11-27 à v2, itens 13 e 14; transactions-002, RL-10)
  - Given a linha TRA-R12 e a dependência com auth
  - When se lê o que acontece com o motivo e com quem cancela
  - Then TRA-R12 diz: um motivo de 501 caracteres mostra "O motivo deve ter no máximo 500 caracteres."; um motivo de 500 caracteres é aceito; um motivo "   " (só espaços) mostra "Informe o motivo do cancelamento."; um motivo "  Compra duplicada  " é gravado como "Compra duplicada"; enquanto não houver login, o formulário de cancelamento pede quem está cancelando, com as opções Otto e Luana, e o campo é obrigatório; a dependência com auth diz o mesmo sobre quem cancela; a linha só tem [gap] para a mensagem do campo "quem está cancelando" vazio

## Mensagens e textos
| Código | Texto | Chunk |
|---|---|---|
| Sucesso despesa | "Despesa registrada." | transactions-002 |
| Sucesso receita | "Receita registrada." | transactions-002 |
| Marca de cancelado (RL-10) | "cancelado" | transactions-002 |
| Recorrentes (LR-02) | "Repetir do mês anterior" | transactions-004 |
| Parcela na lista (seção 5.4) | "Geladeira (2/10)" e "em 10 parcelas" (exemplos da fonte; o PRD descreve o formato) | credit-cards-002 |
| Responsável vazio (sem código) | "Escolha o responsável." | nenhum chunk: resposta do usuário em 2026-11-27 na 0001, revisão da v1, item 1 |
| Observação acima de 500 (sem código) | "A observação deve ter no máximo 500 caracteres." | nenhum chunk: resposta do usuário em 2026-11-27 na 0001, revisão da v1, item 2 |
| Motivo do cancelamento vazio (sem código) | "Informe o motivo do cancelamento." | nenhum chunk: resposta do usuário em 2026-11-27 nesta demanda, item 7 |
| Motivo do cancelamento acima de 500 (sem código) | "O motivo deve ter no máximo 500 caracteres." | nenhum chunk: resposta do usuário em 2026-11-27 nesta demanda, revisão da v2, item 13 (aceite da sugestão) |
| Aviso de limite (seção 4.6, sem código) | "Esta compra passa do limite do cartão." | nenhum chunk: resposta do usuário em 2026-11-27 nesta demanda, item 10 |
| Marca de ajuste | "ajuste" | nenhum chunk: resposta do usuário em 2026-11-27 nesta demanda, item 4 (aceite da sugestão) |

## Telas
- Nenhuma: demanda de conhecimento, sem protótipo. [confirmed] (request.md, Tipo: knowledge)

## Mudanças no conhecimento
Aplicadas como rascunho em `knowledge/modules/transactions/prd.md`, com `approved: false`.

Da v1 (mantidas):
- Frontmatter: `approved_on:` incluído (vazio); `chunks` ganha credit-cards-003 e categories-001. [confirmed] (template prd.md; AC-02)
- TRA-R13/TRA-R14 separados em duas linhas. [confirmed] (prd.md antes da revisão, linha 34)
- TRA-R18 (novo): aviso de limite do cartão sem impedir a compra. [confirmed] (credit-cards-001, seção 4.6)
- Regras: RC-04, seção 4.6 e "Descrição sem espaços nas pontas" incluídas. [confirmed] (categories-001; credit-cards-001)
- "Fora do escopo": validações do cadastro de cartão (seção 6.2). [confirmed] (credit-cards-003)

Na v2:
- TRA-R03: o conflito sai; vazio sem login, usuário atual com login. [confirmed] (resposta do usuário em 2026-11-27, item 3)
- TRA-R05, TRA-R09, RL-03, RL-12, "Descrição sem espaços nas pontas": [inferred] passa a [confirmed]. [confirmed] (resposta do usuário em 2026-11-27, item 2)
- TRA-R09: cancelados aparecem na lista com "cancelado". TRA-R10: visão por pessoa é o único filtro. [confirmed] (item 12)
- TRA-R11: categoria desativada pode ser mantida na edição; dependência com categories atualizada. [confirmed] (item 11)
- TRA-R12: motivo obrigatório, até 500 caracteres, mensagem de vazio; mensagem acima de 500 e "quem cancelou" sem login marcadas [gap]. [confirmed] (item 7; transactions-002, RL-10)
- TRA-R14: vale também para compra no cartão. [confirmed] (item 9)
- TRA-R15: identificação do ajuste; o [gap] sai. [confirmed] (item 4)
- TRA-R16: dia inexistente vai para o último dia do mês atual. [confirmed] (item 5)
- TRA-R18: texto do aviso; o [gap] sai. [confirmed] (item 10)
- TRA-R19 (novo): edição de descrição, categoria, responsável e observação da parcelada; cartão e data não editáveis. [confirmed] (item 8)
- Dependência auth: responsável vazio enquanto não houver login. [confirmed] (item 3)
- "Fora do escopo": recorrentes cita o item 1; novas linhas "quem digitou" (item 6), filtros extras (item 12), edição de cartão ou data da parcelada (item 8). [confirmed]
- "Lacunas em aberto": saem as 12 da v1; entram 2 novas (mensagem do motivo acima de 500; "quem cancelou" sem login). [confirmed] (respostas do usuário em 2026-11-27; transactions-002, RL-10)

Na v3:
- TRA-R12: motivo sem espaços nas pontas (só espaços conta como vazio); acima de 500 caracteres mostra "O motivo deve ter no máximo 500 caracteres."; sem login, o formulário de cancelamento pede quem está cancelando (Otto ou Luana), obrigatório. Os dois [gap] da v2 saem; entra um [gap] para a mensagem desse campo vazio. [confirmed] (resposta do usuário em 2026-11-27 à v2, itens 13 e 14)
- Dependência auth: sem login, quem cancela é escolhido no formulário de cancelamento. [confirmed] (item 14)
- "Lacunas em aberto": saem as 2 da v2; entra 1 nova (mensagem para "quem está cancelando" vazio). [inferred] (o item 14 torna o campo obrigatório, mas nem ele nem um chunk dão o texto da mensagem)

Arquivo alterado: só `knowledge/modules/transactions/prd.md`.

## Respostas do usuário
- 2026-11-27 · resposta às 12 perguntas da v1 → "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12. 7: obrigatório, até 500 caracteres, mensagem 'Informe o motivo do cancelamento.'. 10: mensagem 'Esta compra passa do limite do cartão.'."
  - Itens 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12: aceitas as sugestões da v1, como estavam escritas em "Perguntas em aberto" da v1 (recorrentes só "Repetir do mês anterior"; respostas da 0001 valem para o módulo; responsável vazio sem login e usuário atual com login; ajuste como lançamento comum no mês atual com a marca "ajuste" e a referência ao mês fechado, despesa a mais corrigida por receita de ajuste, e isso vira decisão; dia inexistente vai para o último dia do mês atual; não guardar quem digitou na primeira versão, rever com auth; parcelada edita descrição, categoria, responsável e observação para todas as parcelas, cartão e data não; VL-17 como está; categoria desativada mantida na edição, troca só com ativas; só visão por pessoa, cancelados com "cancelado").

- 2026-11-27 · resposta às perguntas 13 e 14 da v2 → "Concordo com as duas sugestões, 13 e 14. Pode ir para o portão."
  - Item 13: aceita a sugestão da v2: motivo acima de 500 caracteres mostra "O motivo deve ter no máximo 500 caracteres."; os espaços das pontas são tirados como na descrição, então um motivo só com espaços conta como vazio.
  - Item 14: aceita a sugestão da v2: até o módulo auth existir, o formulário de cancelamento pede quem está cancelando (Otto ou Luana), obrigatório, como o responsável.
  - "Pode ir para o portão" não é aprovação: a spec e o PRD seguem com `approved: false` até o OK explícito no portão. [confirmed] (bezalel-core, princípio 2)

## Perguntas em aberto
- [x] 1 a 12 da v1: respondidas em 2026-11-27 (ver "Respostas do usuário").
- [x] 13 e 14 da v2: respondidas em 2026-11-27 (ver "Respostas do usuário"). Texto original das perguntas:
- [x] 13. Motivo do cancelamento acima de 500 caracteres: qual mensagem? E um motivo só com espaços conta como vazio? Sugestão: "O motivo deve ter no máximo 500 caracteres.", no mesmo molde da observação, e tirar os espaços das pontas como na descrição, então só espaços conta como vazio. [inferred] (da mensagem da observação, resposta da 0001, revisão da v1, item 2, e da regra "Descrição sem espaços nas pontas")
- [x] 14. "Quem cancelou" (RL-10, transactions-002): sem login não há usuário atual. Até o módulo auth existir, o formulário de cancelamento pede quem está cancelando (Otto ou Luana), ou o cancelamento fica sem autor e isso vira desvio registrado? Sugestão: pedir Otto ou Luana no formulário de cancelamento, obrigatório, como o responsável. [inferred] (de RL-10, que exige o autor, e do item 6, que deixou "quem digitou" para depois do auth)
- [ ] 15. O item 14 tornou obrigatório o campo "quem está cancelando" no formulário de cancelamento, mas nem a resposta nem um chunk trazem a mensagem para esse campo vazio. Qual texto mostrar? Sugestão: "Escolha quem está cancelando.", no mesmo molde de "Escolha o responsável.". [inferred] (da mensagem do responsável vazio, resposta da 0001, revisão da v1, item 1). Para o portão, esta pergunta precisa de resposta ou de aceite explícito como lacuna. **Aceita no portão em 2026-11-27, como está.**
