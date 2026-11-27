---
demand: 0004-record-transactions-decisions
modules: [transactions, categories, credit-cards, auth]
updated: 2026-11-27
version: 2
approved: true
approved_on: 2026-11-27
chunks: [transactions-002, transactions-004, transactions-005, categories-001]
---

# 0004 · Registrar as decisões das demandas 0001 e 0002: spec

## Resumo
As escolhas que o usuário fez nas demandas 0001 e 0002 passam a existir como arquivos em `bezalel/decisions/`, um por decisão, no modelo `decision.md`, com as palavras do usuário e a sugestão aceita como estava na spec da época. Ficam `status: proposed` até o portão desta demanda. Nenhuma regra, requisito ou chunk muda. [confirmed] (request.md, "Como o usuário escreveu"; bezalel-core, princípio 4)

## No escopo
- Criar `bezalel/decisions/` com 15 arquivos de decisão, de `0001` a `0015`, numerados a partir de 0001 porque a pasta não existia. [confirmed] (request.md, "Riscos vistos na triagem", Glob vazio em bezalel/decisions/). A lista são as 15 propostas, sem juntar nenhuma. [confirmed] (resposta do usuário em 2026-11-27, item 1)
- Uma decisão tomada nas duas demandas vira um arquivo só, com `demand` igual à primeira demanda e a segunda citada no corpo. [confirmed] (handoffs/01-orchestrator.md, risco 3; request.md, "Riscos vistos na triagem")
- Quando a decisão foi tomada aceitando uma sugestão, o arquivo cita a resposta literal do usuário e, separada dela, a sugestão aceita como está escrita na spec da época, sem reescrever a regra. [confirmed] (handoffs/01-orchestrator.md, risco 2)
- Em `modules/transactions/status.md`, seção "Decisões tomadas": uma linha por decisão, com link para o arquivo. [confirmed] (agente analista, "Knowledge demands": "Link it from the status 'Decisions taken' of each module it shapes"; templates/status.md, "Decisions taken")
- Em `modules/transactions/status.md`, o item 1 de "Problemas conhecidos" passa a dizer que as decisões estão registradas como `proposed` até o portão desta demanda, mantendo o fato de que a 0002 fechou sem elas; e "Histórico" ganha uma linha da 0004, sem apagar as antigas. [confirmed] (resposta do usuário em 2026-11-27, item 3; templates/status.md, "Never delete history lines")

## Fora do escopo
- Aceitar as decisões (`status: accepted`): só no portão desta demanda, com OK explícito. [confirmed] (handoffs/01-orchestrator.md, risco 5; template decision.md)
- Decisões que são só escopo de uma demanda, sem efeito no módulo: só as 16 categorias padrão na 0001, divisão do cartão para outra demanda, PRD aceito "para esta demanda", lista simples do mês na 0001; e "as respostas da 0001 valem para o módulo" e VL-17 para compra no cartão, como arquivos próprios. [confirmed] (resposta do usuário em 2026-11-27, item 1: "Mantém as 15")
- Textos de mensagem escolhidos pelo usuário que não fazem parte de uma escolha de comportamento ("A observação deve ter no máximo 500 caracteres.", "Esta compra passa do limite do cartão."): já estão literais no prd.md, TRA-R05 e TRA-R18. [confirmed] (resposta do usuário em 2026-11-27, item 1: "Mantém as 15")
- A mensagem "Escolha quem está cancelando.", decidida na 0003, como arquivo de decisão próprio: ela fica só em "Consequências" da decisão 0002 e na linha do status que cita a 0003. [confirmed] (resposta do usuário em 2026-11-27, item 2)
- Fechar a lacuna de recorrentes em `context.md`: fica para depois; context.md não muda nesta demanda, e a lacuna continua aberta, já com a decisão 0009 como resposta proposta. [confirmed] (resposta do usuário em 2026-11-27, item 4)
- `status.md` de categories, credit-cards e auth: esses arquivos não existem, e criar status não foi pedido. [confirmed] (Glob em knowledge/modules/*/status.md: só transactions)
- prd.md de qualquer módulo, chunks, fontes, `knowledge/index.md` e índices de módulo: não mudam. [confirmed] (request.md, Triagem: "Nenhum PRD ou chunk desses módulos muda por esta demanda")
- Código, protótipo e plano: demanda de tipo knowledge. [confirmed] (request.md, `kind: knowledge`)

## Regras de negócio
Nenhuma regra muda. As decisões só registram a origem do que o prd.md aprovado já diz sobre estas regras. [confirmed] (prd.md, "Regras de negócio")

| Regra | O que significa nesta demanda | Chunk |
|---|---|---|
| Seção 2.2 | Base das decisões 0005 (limites da descrição) e 0001 (responsável obrigatório). [confirmed] (prd.md, "Campos e consistência") | transactions-002 |
| RL-01 | Base da decisão 0008: ajuste com valor sempre positivo. [confirmed] (prd.md, TRA-R15) | transactions-002 |
| RL-03 | Base da decisão 0004: "hoje" no horário de Brasília. [confirmed] (prd.md, RL-03) | transactions-002 |
| RL-08 | Base da decisão 0003: quem digitou não é registrado. [confirmed] (prd.md, RL-08 e "Fora do escopo") | transactions-002 |
| RL-10 | Base das decisões 0002, 0014 e 0015: quem cancelou, marca "cancelado", motivo. [confirmed] (prd.md, TRA-R12) | transactions-002 |
| RL-12 | Base da decisão 0006: comparação da descrição nos duplicados. [confirmed] (prd.md, RL-12) | transactions-002 |
| LR-01 a LR-03 | Base das decisões 0009 e 0010: recorrentes só por "Repetir do mês anterior", dia inexistente. [confirmed] (prd.md, TRA-R16 e "Recorrentes") | transactions-004 |
| "Ajuste" | Base da decisão 0008. [confirmed] (prd.md, TRA-R15) | transactions-005 |
| RC-04 | Base da decisão 0012: categoria desativada mantida na edição. [confirmed] (prd.md, TRA-R11) | categories-001 |

## Critérios de aceite
Os critérios são verificações sobre `bezalel/decisions/` e `modules/transactions/status.md`.

- **AC-01** Um arquivo por decisão [confirmed] (template decision.md, "One decision per file"; bezalel-core, "kebab-case")
  - Given a lista de 15 decisões mantida pelo usuário em 2026-11-27, item 1
  - When se lista `bezalel/decisions/`
  - Then há exatamente um arquivo por decisão da lista, de `0001-...md` a `0015-...md`, sem número pulado ou repetido, cada nome com 4 dígitos e slug em inglês kebab-case; nenhum outro arquivo
- **AC-02** Frontmatter completo [confirmed] (template decision.md)
  - Given cada arquivo de decisão
  - When se lê o frontmatter
  - Then `decision` é igual ao nome do arquivo sem `.md`; `date: 2026-11-27`; `demand` é `0001-register-transaction` ou `0002-approve-transactions-prd`; `recorded_in: 0004-record-transactions-decisions`; `modules` começa por `transactions` e só tem ids de [transactions, categories, credit-cards, auth]; `status: proposed`; `superseded_by` vazio
- **AC-03** Palavras do usuário literais [confirmed] (template decision.md, "quote their words"; handoffs/01-orchestrator.md, risco 2)
  - Given cada citação entre `> "..."` na seção "Decisão"
  - When se procura o texto em 0001/request.md ("Mensagens posteriores"), 0001/spec.md ou 0002/spec.md ("Respostas do usuário")
  - Then o texto aparece igual, caractere por caractere, com a data 2026-11-27 e a demanda certas; por exemplo, a decisão 0003 cita "3. Não guardar agora." e a decisão 0015 cita "7: obrigatório, até 500 caracteres, mensagem 'Informe o motivo do cancelamento.'."
- **AC-04** Sugestão aceita sem reescrita [confirmed] (handoffs/01-orchestrator.md, risco 2)
  - Given uma decisão cuja citação é "Concordo com as sugestões em 1, 2, 3, 4, 5, 6, 8, 9, 11 e 12." ou "Concordo com as duas sugestões, 13 e 14."
  - When se lê o trecho "Sugestão aceita"
  - Then ele reproduz o texto da sugestão daquele item como está em 0002/spec.md ("Respostas do usuário" para os itens 1 a 12; "Perguntas em aberto", itens 13 e 14), e a seção "Decisão" não traz nenhum comportamento que não esteja nessa sugestão ou no requisito do prd.md citado em "Consequências"
- **AC-05** Decisão das duas demandas em um arquivo só [confirmed] (handoffs/01-orchestrator.md, risco 3)
  - Given as decisões 0001 (responsável sem login), 0003 (quem digitou), 0004 (fuso), 0005 (espaços nas pontas), 0006 (duplicados) e 0007 (ordem da lista)
  - When se lê cada uma
  - Then `demand: 0001-register-transaction`, e o corpo cita a resposta da 0001 e a da 0002 (revisão da v1, item 2, 3, 6 ou 13 conforme o caso); não existe outro arquivo com a mesma decisão
- **AC-06** Coerente com o prd.md [confirmed] (prd.md aprovado em 2026-11-27)
  - Given cada decisão e os ids citados em "Onde se aplica"
  - When se compara a seção "Decisão" com essas linhas do prd.md
  - Then todo id citado existe no prd.md e nada se contradiz; em particular: a decisão 0010 diz que 31/01/2027 copiado para fevereiro vai para 28/02/2027 (TRA-R16); a decisão 0008 diz que uma despesa lançada a mais em outubro já fechado é corrigida com uma receita de ajuste em novembro que aponta para outubro (TRA-R15); a decisão 0015 diz que um motivo de 501 caracteres mostra "O motivo deve ter no máximo 500 caracteres." e um de 500 é aceito (TRA-R12)
- **AC-07** Alternativas com evidência [confirmed] (bezalel-core, princípio 1)
  - Given a seção "Alternativas consideradas" de cada decisão
  - When se procura a origem de cada alternativa
  - Then cada uma cita a pergunta da spec, a triagem ou a lacuna onde ela apareceu; quando nenhuma apareceu, a seção diz "Nenhuma registrada" com a pergunta de origem; nenhum motivo de rejeição foi inventado
- **AC-08** Links no status de transactions [confirmed] (agente analista, "Knowledge demands")
  - Given `modules/transactions/status.md`, seção "Decisões tomadas"
  - When se contam as linhas
  - Then há uma linha por decisão de 0001 a 0015, cada uma com link relativo `../../../decisions/NNNN-slug.md` que abre o arquivo certo e com "(proposed)"; a linha da mensagem "Escolha quem está cancelando." continua citando a demanda 0003
- **AC-09** Status de transactions íntegro [confirmed] (templates/status.md)
  - Given `modules/transactions/status.md` depois desta demanda
  - When se lê o arquivo inteiro
  - Then `state: not-started`; a tabela "Requisitos" tem as mesmas 19 linhas, TRA-R01 a TRA-R19, todas `pending`; "O que existe", as 4 linhas antigas de "Histórico" e o risco do auth em "Problemas conhecidos" estão iguais
- **AC-12** Item em aberto e histórico atualizados [confirmed] (resposta do usuário em 2026-11-27, item 3; templates/status.md)
  - Given `modules/transactions/status.md` depois desta demanda
  - When se lê "Problemas conhecidos" e "Histórico"
  - Then o item 1 de "Problemas conhecidos" diz que as decisões das demandas 0001 e 0002 estão em `bezalel/decisions/` (0001 a 0015) com `status: proposed` até o portão da 0004, e continua dizendo que a 0002 foi fechada como `done` sem cumprir o princípio 4; "Histórico" termina com uma linha "2026-11-27 · 0004-record-transactions-decisions · ..." que cita as 15 decisões `proposed` e o estado not-started, depois das 4 linhas antigas
- **AC-13** Lacuna de recorrentes continua aberta [confirmed] (resposta do usuário em 2026-11-27, item 4)
  - Given `bezalel/context.md`, "Lacunas em aberto"
  - When se lê a linha dos recorrentes
  - Then ela continua `- [ ] [gap] Lançamentos recorrentes (salário, aluguel, assinaturas) entram no módulo de Lançamentos desde o início ou ficam para depois?`, sem mudança; nenhuma decisão foi escrita para a mensagem "Escolha quem está cancelando." (resposta do usuário em 2026-11-27, item 2)
- **AC-10** Nada fora do escopo mudou [confirmed] (agente analista, "Never change chunks, sources, the knowledge index or another module")
  - Given os arquivos de `bezalel/knowledge/` e `bezalel/context.md`
  - When se compara com o estado anterior a esta demanda
  - Then em `bezalel/knowledge/` só mudou `modules/transactions/status.md`; prd.md de todos os módulos, chunks, fontes, índices e context.md estão iguais
- **AC-11** Nenhuma decisão inventada [confirmed] (template decision.md, "Never record as a decision something the user did not choose")
  - Given cada arquivo de decisão
  - When se procura a escolha do usuário que o originou
  - Then cada um aponta uma resposta do usuário com data e item; nenhum registra como decisão algo que só a fonte diz

## Mensagens e textos
Textos que aparecem literais nos arquivos de decisão, sem mudança.

| Código | Texto | Chunk |
|---|---|---|
| Responsável vazio (decisão 0001) | "Escolha o responsável." | nenhum chunk: resposta do usuário em 2026-11-27 na 0001, revisão da v1, item 1 |
| Quem está cancelando vazio (decisão 0002, só em "Consequências") | "Escolha quem está cancelando." | nenhum chunk: resposta do usuário em 2026-11-27 na 0003, item 3 |
| Motivo vazio (decisão 0015) | "Informe o motivo do cancelamento." | nenhum chunk: resposta do usuário em 2026-11-27 na 0002, revisão da v1, item 7 |
| Motivo acima de 500 (decisão 0015) | "O motivo deve ter no máximo 500 caracteres." | nenhum chunk: sugestão do item 13 da v2 da 0002, aceita em 2026-11-27 |
| Marca de ajuste (decisão 0008) | "ajuste" | nenhum chunk: sugestão do item 4 da v1 da 0002, aceita em 2026-11-27 |
| Marca de cancelado (decisão 0014) | "cancelado" | transactions-002 |
| Recorrentes (decisões 0009 e 0010) | "Repetir do mês anterior" | transactions-004 |

## Telas
- Nenhuma: demanda de tipo knowledge, sem tela. [confirmed] (request.md, `kind: knowledge`)

## Mudanças no conhecimento
Aplicadas como rascunho, todas as decisões com `status: proposed`.

- `bezalel/decisions/0001-no-login-manual-responsible.md`: sem login, o responsável abre vazio e é escolhido entre Otto e Luana; com login, abre com o usuário atual. [confirmed] (0001/request.md, "Mensagens posteriores", item 3; 0001/spec.md, revisão da v1, item 1; 0002/spec.md, revisão da v1, item 3)
- `bezalel/decisions/0002-canceller-chosen-in-cancel-form.md`: sem login, o formulário de cancelamento pede quem está cancelando, obrigatório. [confirmed] (0002/spec.md, revisão da v2, item 14)
- `bezalel/decisions/0003-typist-not-recorded.md`: quem digitou não é registrado nesta versão; rever com auth. [confirmed] (0001/spec.md, revisão da v1, item 3; 0002/spec.md, revisão da v1, item 6)
- `bezalel/decisions/0004-today-in-brasilia-time.md`: "hoje" no horário de Brasília, no navegador e no servidor. [confirmed] (0001/spec.md, revisão da v1, item 6; 0002/spec.md, revisão da v1, item 2)
- `bezalel/decisions/0005-trim-description-and-reason.md`: espaços das pontas da descrição e do motivo tirados antes de validar e não gravados. [confirmed] (0001/spec.md, revisão da v1, item 7, e revisão da v2; 0002/spec.md, revisão da v1, item 2, e revisão da v2, item 13)
- `bezalel/decisions/0006-duplicate-check-ignores-spaces-and-case.md`: duplicado compara a descrição sem espaços das pontas e sem maiúsculas. [confirmed] (0001/spec.md, revisão da v1, item 7; 0002/spec.md, revisão da v1, item 2)
- `bezalel/decisions/0007-month-list-order.md`: data mais recente primeiro; na mesma data, o último registrado primeiro. [confirmed] (0001/spec.md, revisão da v2, item 8; 0002/spec.md, revisão da v1, item 2)
- `bezalel/decisions/0008-adjustment-as-regular-entry.md`: ajuste é lançamento comum no mês atual, com a marca "ajuste" e a referência ao mês fechado. [confirmed] (0002/spec.md, revisão da v1, item 4)
- `bezalel/decisions/0009-recurring-only-repeat-previous-month.md`: recorrentes só com "Repetir do mês anterior" nesta versão. [confirmed] (0002/spec.md, revisão da v1, item 1)
- `bezalel/decisions/0010-missing-day-goes-to-last-day.md`: dia inexistente vai para o último dia do mês atual. [confirmed] (0002/spec.md, revisão da v1, item 5)
- `bezalel/decisions/0011-installment-purchase-editing.md`: na parcelada, descrição, categoria, responsável e observação mudam todas as parcelas; cartão e data não. [confirmed] (0002/spec.md, revisão da v1, item 8)
- `bezalel/decisions/0012-deactivated-category-kept-on-edit.md`: categoria desativada mantida na edição; troca só com ativas. [confirmed] (0002/spec.md, revisão da v1, item 11)
- `bezalel/decisions/0013-person-view-only-filter.md`: a visão por pessoa é o único filtro da lista. [confirmed] (0002/spec.md, revisão da v1, item 12)
- `bezalel/decisions/0014-cancelled-shown-in-list.md`: cancelados aparecem na lista com "cancelado". [confirmed] (0002/spec.md, revisão da v1, item 12)
- `bezalel/decisions/0015-cancellation-reason-required.md`: motivo obrigatório, até 500 caracteres, com as duas mensagens. [confirmed] (0002/spec.md, revisão da v1, item 7, e revisão da v2, item 13)
- `modules/transactions/status.md`, "Decisões tomadas": as 5 linhas que viraram arquivo são trocadas por 15 linhas com link, uma por decisão; a linha da mensagem da 0003 fica como está. [confirmed] (agente analista, "Knowledge demands"; templates/status.md)
- `modules/transactions/status.md`, "Problemas conhecidos": o item 1 passa a "Item em aberto até o portão da 0004", dizendo que as decisões estão em `bezalel/decisions/` (0001 a 0015) com `status: proposed`; o fato de a 0002 ter fechado sem elas fica. [confirmed] (resposta do usuário em 2026-11-27, item 3)
- `modules/transactions/status.md`, "Histórico": nova linha "2026-11-27 · 0004-record-transactions-decisions · ...", depois das 4 antigas. [confirmed] (resposta do usuário em 2026-11-27, item 3)
- `context.md`: nenhuma mudança; fechar a lacuna de recorrentes fica para depois. [confirmed] (resposta do usuário em 2026-11-27, item 4)

## Respostas do usuário
- 2026-11-27 · Perguntas em aberto 1 a 4 da spec v1 (lista de decisões, mensagem da 0003, status.md, lacuna de recorrentes em context.md) → "1. Mantém as 15, sem juntar. 2. Não. 3. Sim. 4. Fica para depois. Pode ir para o portão."
  - "Pode ir para o portão" não é aprovação: a spec segue com `approved: false` e as decisões com `status: proposed` até o OK explícito no portão. [confirmed] (bezalel-core, princípio 2)

## Perguntas em aberto
Todas respondidas em 2026-11-27 (ver "Respostas do usuário"). Texto original das perguntas:
- [x] 1. Quais escolhas viram arquivo de decisão? A proposta são as 15 de "Mudanças no conhecimento". Ficaram de fora: (a) só as 16 categorias padrão na 0001; (b) cartão e parcelas para outra demanda; (c) PRD aceito "para esta demanda" na 0001; (d) lista simples do mês na 0001; (e) "as respostas da 0001 valem para o módulo" (0002, item 2), que já aparece dentro das decisões 0001 e 0003 a 0007; (f) as mensagens "A observação deve ter no máximo 500 caracteres." e "Esta compra passa do limite do cartão."; (g) VL-17 vale para compra no cartão (0002, item 9, "VL-17 como está"). Sugestão: manter as 15 e deixar (a) a (g) de fora, porque são escopo de uma demanda, texto já literal no prd.md ou confirmação da fonte sem outra opção. Também dá para juntar 0013 e 0014 (mesmo item 12) ou 0005 e 0006 (mesmo item 7) se preferir menos arquivos. [inferred] (do template decision.md, "one recorded choice", e de prd.md, TRA-R05, TRA-R14 e TRA-R18)
  → respondida em 2026-11-27: "1. Mantém as 15, sem juntar." (AC-01)
- [x] 2. A mensagem "Escolha quem está cancelando." (0003, item 3) entra como decisão? Sugestão: não como arquivo próprio, pelo mesmo motivo de (f); ela já aparece em "Consequências" da decisão 0002 e na linha do status que cita a 0003. Se preferir arquivo próprio, ele seria a 0016, com `demand: 0003-sync-transactions-status`. [inferred] (de 0003/request.md, item 3, e prd.md, TRA-R12)
  → respondida em 2026-11-27: "2. Não." (Fora do escopo; AC-13)
- [x] 3. Atualizar no `modules/transactions/status.md` o item 1 de "Problemas conhecidos" e o "Histórico"? Sugestão: sim; o item passa a dizer que as decisões estão registradas em `bezalel/decisions/` como `proposed` nesta demanda e que a 0002 foi fechada sem elas (sem apagar o fato), e entra a linha "2026-11-27 · 0004-record-transactions-decisions · ...". Os links em "Decisões tomadas" já estão aplicados, porque a regra de demandas de conhecimento os pede. [inferred] (de templates/status.md, "Never delete history lines")
  → respondida em 2026-11-27: "3. Sim." (No escopo; AC-12)
- [x] 4. Fechar a lacuna de recorrentes em `context.md` com a decisão 0009? Sugestão: sim, marcando `[x]` e citando a resposta da 0002 (revisão da v1, item 1) e a decisão 0009; o analista não escreve em context.md, então isso fica com o orquestrador. [inferred] (de context.md, "Lacunas em aberto", e 0002/handoffs/03-analyst.md, risco 1)
  → respondida em 2026-11-27: "4. Fica para depois." (Fora do escopo; AC-13)
