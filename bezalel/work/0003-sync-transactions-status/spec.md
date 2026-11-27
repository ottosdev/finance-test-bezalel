---
demand: 0003-sync-transactions-status
modules: [transactions]
updated: 2026-11-27
version: 1
approved: true
approved_on: 2026-11-27
chunks: [transactions-002]
---

# 0003 · Sincronizar o status de Lançamentos com o PRD aprovado: spec

## Resumo
O status.md de Lançamentos passa a refletir o prd.md: os 19 requisitos (TRA-R01 a TRA-R19), todos pending, o histórico das demandas 0001 a 0003 e os itens em aberto. O índice do módulo deixa de chamar o PRD de rascunho, e a lacuna de TRA-R12 é fechada com a mensagem escolhida pelo usuário. [confirmed] (request.md; resposta do usuário em 2026-11-27, itens 1, 2 e 3)

## No escopo
- Reescrever `modules/transactions/status.md` com a tabela TRA-R01 a TRA-R19, na ordem do prd.md, todos `pending`, e estado `not-started`. [confirmed] (prd.md, tabela "Requisitos"; request.md, triagem; work/0001-register-transaction/request.md, nada construído)
- Acrescentar ao histórico do status as linhas das demandas 0001, 0002 e 0003, sem apagar a linha existente. [confirmed] (request.md, triagem; templates/status.md, "Never delete history lines")
- Registrar no status, como item em aberto, que as decisões das demandas 0001 e 0002 não estão em `bezalel/decisions/`. [confirmed] (resposta do usuário em 2026-11-27, item 1)
- Preencher "Decisões tomadas" do status com as decisões que o prd.md já traz, cada uma com a demanda em que foi tomada. [inferred] (o modelo de status pede "one line each, with where it was decided"; as decisões estão no prd.md como respostas do usuário)
- Corrigir o texto do prd.md em `modules/transactions/index.md`, que hoje diz "(rascunho, aguardando aprovação)". [confirmed] (resposta do usuário em 2026-11-27, item 2)
- Fechar a lacuna de TRA-R12 no prd.md com a mensagem "Escolha quem está cancelando." e tirar a lacuna de "Lacunas em aberto". [confirmed] (resposta do usuário em 2026-11-27, item 3)

## Fora do escopo
- Criar `bezalel/decisions/` e registrar nele as decisões da 0001 e da 0002: ficam como item em aberto no status, para uma demanda futura. [confirmed] (resposta do usuário em 2026-11-27, item 1)
- Mudar qualquer requisito do prd.md além da mensagem de TRA-R12. [confirmed] (request.md, "Como o usuário escreveu"; resposta do usuário em 2026-11-27, item 3)
- Mudar chunks, fontes, `knowledge/index.md`, `context.md` ou arquivos de outros módulos (credit-cards, dashboard, categories, auth). [confirmed] (request.md, "Também toca: nenhum")
- Fechar a lacuna de recorrentes em `context.md`: segue aberta, fora desta demanda. [confirmed] (context.md, "Lacunas em aberto"; work/0002-approve-transactions-prd/handoffs/04-analyst.md, risco 2)
- Atualizar a spec da 0001: ela não cobre cancelamento. [inferred] (de work/0001-register-transaction/request.md, "Requisitos do PRD envolvidos", que não cita TRA-R12)
- Código, protótipo e plano: demanda de tipo knowledge. [confirmed] (request.md, `kind: knowledge`)

## Regras de negócio
| Regra | O que significa para esta demanda | Chunk |
|---|---|---|
| RL-10 | Cancelar exige registrar quem cancelou; sem login, esse campo é obrigatório no formulário e agora tem mensagem própria (TRA-R12). | transactions-002 |

## Critérios de aceite
- **AC-01** Tabela de requisitos completa [confirmed] (prd.md, tabela "Requisitos")
  - Dado o prd.md com 19 requisitos, de TRA-R01 a TRA-R19
  - Quando se abre o status.md, seção "Requisitos"
  - Então há exatamente 19 linhas, de TRA-R01 a TRA-R19, na mesma ordem do prd.md, cada uma em linha própria com 3 colunas, situação `pending` e evidência "[gap] nada construído ainda".
- **AC-02** Estado do módulo [confirmed] (knowledge/index.md, linha do módulo transactions; templates/status.md)
  - Dado que nada foi construído no módulo
  - Quando se lê o frontmatter do status.md
  - Então `state: not-started` e `updated: 2026-11-27`, e o estado é igual ao da linha transactions em `knowledge/index.md` (not-started).
- **AC-03** Nenhum progresso sem evidência [confirmed] (work/0001-register-transaction/request.md, `state: spec`)
  - Dado que a 0001 tem só a spec aprovada
  - Quando se lê "O que existe" no status.md
  - Então a seção diz "Nada ainda." e cita a 0001 só como spec aprovada, sem nada construído; nenhum requisito está `partial` ou `done`.
- **AC-04** Histórico preservado e completo [confirmed] (request.md, triagem; templates/status.md)
  - Dado o histórico atual com a linha "2026-11-27 · módulo criado · estado not-started; prd.md escrito, aguardando aprovação (approved: false)."
  - Quando se lê "Histórico" no status.md
  - Então essa linha continua igual, e depois dela vêm, nesta ordem, uma linha para 0001-register-transaction (spec v3 aprovada, nada construído), uma para 0002-approve-transactions-prd (prd.md aprovado em 2026-11-27, TRA-R18 e TRA-R19 novos, status não atualizado) e uma para 0003-sync-transactions-status (status sincronizado, mensagem de TRA-R12 definida, prd.md em rascunho até o portão).
- **AC-05** Decisões não registradas como item em aberto [confirmed] (resposta do usuário em 2026-11-27, item 1)
  - Dado que `bezalel/decisions/` não existe
  - Quando se lê "Problemas conhecidos" no status.md
  - Então há um item em aberto dizendo que as decisões das demandas 0001 e 0002 não estão em `bezalel/decisions/` e que a 0002 foi fechada sem cumprir o princípio 4; e a pasta `bezalel/decisions/` continua sem existir.
- **AC-06** Decisões tomadas com origem [inferred] (templates/status.md, "Decisions taken")
  - Dado o prd.md com respostas do usuário das demandas 0001 e 0002
  - Quando se lê "Decisões tomadas" no status.md
  - Então cada linha cita a demanda e o item em que a decisão foi tomada, e o requisito ou a regra do prd.md onde ela está; nenhuma linha traz uma decisão que não esteja no prd.md ou nas respostas do usuário.
- **AC-07** Risco de auth no status [confirmed] (prd.md, "Depende de outros módulos")
  - Dado que o módulo auth não tem chunks
  - Quando se lê "Problemas conhecidos" no status.md
  - Então há um risco dizendo que o responsável padrão (TRA-R03) e quem cancelou (TRA-R12), com login, ainda não têm regra escrita.
- **AC-08** Mensagem de TRA-R12 no prd.md [confirmed] (resposta do usuário em 2026-11-27, item 3; RL-10, transactions-002)
  - Dado o requisito TRA-R12 com a mensagem do campo "quem está cancelando" marcada [gap]
  - Quando se lê TRA-R12 no prd.md
  - Então o texto traz, literalmente, "Escolha quem está cancelando." para esse campo vazio, a evidência cita a resposta do usuário em 2026-11-27 na demanda 0003, item 3, e a linha não tem mais nenhum [gap]; todas as outras mensagens de TRA-R12 ("Informe o motivo do cancelamento." e "O motivo deve ter no máximo 500 caracteres.") ficam iguais.
- **AC-09** Lacunas do PRD [confirmed] (resposta do usuário em 2026-11-27, item 3)
  - Dado que a única lacuna aberta do prd.md era a mensagem de TRA-R12
  - Quando se lê "Lacunas em aberto" no prd.md
  - Então não há nenhum item `- [ ]`, e a seção diz que a última lacuna foi respondida em 2026-11-27 na demanda 0003.
- **AC-10** PRD íntegro e em rascunho [inferred] (do agente analista: rascunhos de PRD ficam com `approved: false`; a mudança de TRA-R12 ainda não passou pelo portão)
  - Dado o prd.md alterado só em TRA-R12 e "Lacunas em aberto"
  - Quando se lê o prd.md inteiro
  - Então o frontmatter tem `approved: false` e `approved_on` vazio; `chunks` continua com os mesmos 10 ids, todos citados no corpo; a tabela "Requisitos" tem 19 linhas, uma por requisito, sem linha quebrada ou unida; nenhum outro requisito, regra ou seção mudou.
- **AC-11** Índice do módulo corrigido [confirmed] (resposta do usuário em 2026-11-27, item 2)
  - Dado `modules/transactions/index.md` com "(rascunho, aguardando aprovação)" na linha do prd.md
  - Quando se lê "Arquivos do módulo"
  - Então a linha do prd.md diz que ele foi aprovado em 2026-11-27 na demanda 0002 e que a alteração de TRA-R12 aguarda aprovação na demanda 0003; a linha do status.md continua "(not-started)"; as tabelas "Chunks" e "Chunks relacionados" não mudaram.
- **AC-12** Nada fora do escopo mudou [confirmed] (request.md, "Também toca: nenhum")
  - Dada a lista de arquivos em "Mudanças no conhecimento"
  - Quando se comparam os arquivos de `bezalel/knowledge/` e `bezalel/context.md` com o estado anterior
  - Então só mudaram `modules/transactions/status.md`, `modules/transactions/index.md` e `modules/transactions/prd.md`; chunks, fontes, `knowledge/index.md`, `context.md` e os arquivos de outros módulos estão iguais.

## Mensagens e textos
| Código | Texto | Chunk |
|---|---|---|
| TRA-R12, "quem está cancelando" vazio | "Escolha quem está cancelando." | nenhum chunk: resposta do usuário em 2026-11-27, item 3 (RL-10, transactions-002, só cria o campo) |

## Telas
- Nenhuma: demanda de tipo knowledge, sem tela. [confirmed] (request.md, `kind: knowledge`)

## Mudanças no conhecimento
- `modules/transactions/status.md`: tabela "Requisitos" com TRA-R01 a TRA-R19 (entram TRA-R18 e TRA-R19), todos `pending`; "O que existe" cita a 0001 sem nada construído; "Decisões tomadas" com 6 decisões e a origem de cada uma; "Problemas conhecidos" com 2 itens em aberto (decisões fora de `bezalel/decisions/`; alteração de TRA-R12 aguardando o portão) e 1 risco (auth); "Histórico" com 3 linhas novas (0001, 0002, 0003), a linha antiga mantida. [confirmed] (prd.md, tabela "Requisitos"; resposta do usuário em 2026-11-27, itens 1 e 3; work/0001-register-transaction/request.md; work/0002-approve-transactions-prd/request.md e handoffs/03-analyst.md e 04-analyst.md)
- `modules/transactions/index.md`: a linha do prd.md passa de "(rascunho, aguardando aprovação)" para "(aprovado em 2026-11-27 na demanda 0002; alteração de TRA-R12 aguardando aprovação na demanda 0003)". [confirmed] (resposta do usuário em 2026-11-27, item 2; prd.md aprovado na 0002, work/0002-approve-transactions-prd/request.md, "Mensagens posteriores")
- `modules/transactions/prd.md`: em TRA-R12, "Mensagem para esse campo vazio: [gap]." passa a "Esse campo vazio mostra "Escolha quem está cancelando."." e a evidência ganha a resposta do usuário de 2026-11-27 (0003, item 3), sem o trecho [gap]; "Lacunas em aberto" fica sem itens abertos. [confirmed] (resposta do usuário em 2026-11-27, item 3)
- `modules/transactions/prd.md`, frontmatter: `approved: true` / `approved_on: 2026-11-27` passa a `approved: false` / `approved_on` vazio, porque a mudança de TRA-R12 ainda não foi aprovada. No portão, se o usuário aprovar, o prd.md volta a `approved: true` com `approved_on` da data do portão, a linha do prd.md no index.md passa a "(aprovado)" com a data, e sai do status.md o item em aberto da alteração de TRA-R12. [inferred] (do agente analista, que deixa rascunhos de PRD em `approved: false`; e do princípio 2, o humano aprova os portões)

## Respostas do usuário
- 2026-11-27 · 1. As decisões da 0002 entram nesta demanda? 2. O modules/transactions/index.md entra no escopo? 3. Qual a mensagem para "quem está cancelando" vazio? → "1. Sim, como item em aberto no status. 2. Sim, corrige o texto do índice do módulo transactions. 3. Use 'Escolha quem está cancelando.'. Depois pode ir para o portão."

## Perguntas em aberto
- Nenhuma.
