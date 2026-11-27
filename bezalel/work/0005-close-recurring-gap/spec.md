---
demand: 0005-close-recurring-gap
modules: [transactions]
updated: 2026-11-27
version: 2
approved: true
approved_on: 2026-11-27
chunks: [transactions-004]
---

# 0005 · Fechar a lacuna de lançamentos recorrentes no context.md: spec

## Resumo
A lacuna de recorrentes em `bezalel/context.md` ("Lacunas em aberto") passa a ter resposta: nesta versão, recorrentes não são gerados automaticamente e o módulo de Lançamentos oferece só "Repetir do mês anterior"; a geração automática fica para uma versão futura e deve ser decidida antes de ser construída. A resposta já existe na decisão 0009 (aceita). Só a linha da lacuna muda em `context.md`, e o "Histórico" de `modules/transactions/status.md` ganha uma linha desta demanda. Nenhuma regra, requisito, decisão ou chunk muda. [confirmed] (request.md, "Como o usuário escreveu"; decisions/0009-recurring-only-repeat-previous-month.md, "Decisão"; resposta do usuário em 2026-11-27, itens 1 e 2)

## No escopo
- Escrever em "Mudanças no conhecimento" a mudança exata da linha 32 de `context.md` (linha atual, linha nova, evidência), para ser aplicada no portão. [confirmed] (request.md, "Riscos vistos na triagem"; handoffs/01-orchestrator.md, risco 3)
- O texto novo diz as duas partes da resposta: o que entra agora ("Repetir do mês anterior") e o que fica para depois (geração automática, LR-04). [confirmed] (handoffs/01-orchestrator.md, risco 1; transactions-004, LR-01, LR-02 e LR-04)
- Só a linha da lacuna muda em `context.md`; nenhum outro item ganha linha. [confirmed] (resposta do usuário em 2026-11-27, item 1: "Só o item em aberto.")
- Acrescentar uma linha da 0005 em `modules/transactions/status.md`, "Histórico", sem mudar `state`, a tabela de requisitos, "Decisões tomadas" nem as outras seções. [confirmed] (resposta do usuário em 2026-11-27, item 2: "Sim, adiciona a linha no histórico.")

## Fora do escopo
- Editar `context.md` nesta etapa: a mudança é aplicada no portão. [confirmed] (request.md, "Riscos vistos na triagem")
- Linhas novas em "Objetivo", "Público", "Restrições", "Layout e design" ou "Fontes" de `context.md`. [confirmed] (resposta do usuário em 2026-11-27, item 1)
- `language` e `mode` de `context.md`: não mudam. [confirmed] (handoffs/01-orchestrator.md, risco 3)
- Nova decisão ou edição da decisão 0009: ela já está `accepted` e é a evidência; nenhuma decisão nova foi tomada nesta demanda. [confirmed] (handoffs/01-orchestrator.md, risco 4; decisions/0009-recurring-only-repeat-previous-month.md, frontmatter)
- `modules/transactions/prd.md`: já reflete a resposta (TRA-R16, "Recorrentes" e "Fora do escopo"); não muda. [confirmed] (prd.md, linhas 38, 95-97 e 106)
- Geração automática de recorrentes: fica para uma versão futura, a ser decidida antes de ser construída; quando for pedida, vira uma demanda própria, sem número agora. [confirmed] (transactions-004, LR-04; prd.md, "Fora do escopo")
- Chunks, fontes, `knowledge/index.md`, índice do módulo e outros módulos: não mudam. [confirmed] (agente analista, "Never change chunks, sources, the knowledge index or another module")
- Código, protótipo e plano: demanda de tipo knowledge. [confirmed] (request.md, `kind: knowledge`)

## Regras de negócio
Nenhuma regra muda. As regras abaixo são a base do texto novo da lacuna.

| Regra | O que significa nesta demanda | Chunk |
|---|---|---|
| LR-01 | Parte "agora": nesta versão, recorrentes não são gerados automaticamente. [confirmed] (prd.md, "Recorrentes"; decisão 0009) | transactions-004 |
| LR-02 | Parte "agora": o que existe é "Repetir do mês anterior". [confirmed] (prd.md, TRA-R16) | transactions-004 |
| LR-03 | Contexto: as cópias são lançamentos independentes; não muda nada aqui. [confirmed] (prd.md, TRA-R16) | transactions-004 |
| LR-04 | Parte "depois": geração automática fica para uma versão futura e deve ser decidida antes de ser construída. [confirmed] (prd.md, "Fora do escopo") | transactions-004 |

## Critérios de aceite
Os critérios são verificações sobre `bezalel/context.md` depois do portão, sobre `modules/transactions/status.md` e sobre o restante do conhecimento.

- **AC-01** Lacuna marcada como fechada [confirmed] (request.md; commands/demand.md, aprovação de knowledge: "the gap is ticked with its evidence")
  - Given `bezalel/context.md`, seção "Lacunas em aberto", depois do portão
  - When se lê a linha dos recorrentes
  - Then ela é exatamente a "Linha nova" de "Mudanças no conhecimento": começa por `- [x]`, não tem mais a marca `[gap]` e termina com `[confirmed]` e a evidência entre parênteses
- **AC-02** As duas partes da resposta estão no texto [confirmed] (handoffs/01-orchestrator.md, risco 1; transactions-004, LR-01 e LR-04)
  - Given a linha nova
  - When se procura o que entra agora e o que fica para depois
  - Then ela contém "não são gerados automaticamente", "Repetir do mês anterior" e "fica para uma versão futura e deve ser decidida antes de ser construída"; ela não se reduz a "sim" ou "não"
- **AC-03** Evidência verificável [confirmed] (bezalel-core, princípio 1)
  - Given a evidência citada na linha nova
  - When se abre cada referência
  - Then `bezalel/decisions/0009-recurring-only-repeat-previous-month.md` existe com `status: accepted`; `work/0002-approve-transactions-prd/spec.md`, "Respostas do usuário", tem a resposta de 2026-11-27 que vale para o item 1; transactions-004 tem LR-01 a LR-04
- **AC-04** Nada mais muda em context.md [confirmed] (handoffs/01-orchestrator.md, risco 3; resposta do usuário em 2026-11-27, item 1)
  - Given `bezalel/context.md` antes e depois do portão
  - When se compara o arquivo
  - Then só a linha 32 mudou; o arquivo continua com 32 linhas; o frontmatter (`mode: new`, `language.conversation: en`, `language.documents: pt-BR`, `language.sources: keep-original`) e as seções "Objetivo", "Público", "Restrições", "Layout e design" e "Fontes" estão iguais
- **AC-05** Nenhuma decisão nova nem editada [confirmed] (handoffs/01-orchestrator.md, risco 4)
  - Given `bezalel/decisions/`
  - When se lista a pasta e se lê a decisão 0009
  - Then continuam os mesmos 15 arquivos, 0001 a 0015; a 0009 está igual, com `status: accepted` e `superseded_by` vazio
- **AC-06** Conhecimento do módulo intacto, fora o Histórico [confirmed] (agente analista, "Knowledge demands"; resposta do usuário em 2026-11-27, item 2)
  - Given `bezalel/knowledge/`
  - When se compara com o estado anterior a esta demanda
  - Then `prd.md` de transactions (TRA-R16, "Recorrentes", "Fora do escopo"), chunks, fontes e índices estão iguais; em `status.md`, a única diferença é a linha nova no fim de "Histórico"
- **AC-07** Linha da 0005 no Histórico do status [confirmed] (resposta do usuário em 2026-11-27, item 2; bezalel-core, princípio 4)
  - Given `modules/transactions/status.md`
  - When se lê a seção "Histórico"
  - Then a última linha é exatamente a "Linha nova" de status.md em "Mudanças no conhecimento", depois da linha da 0004; o frontmatter continua `state: not-started` e `updated: 2026-11-27`; a tabela "Requisitos" continua com TRA-R01 a TRA-R19, todos `pending`; "Decisões tomadas" continua com os mesmos 15 links e a linha da mensagem da 0003

## Mensagens e textos
| Código | Texto | Chunk |
|---|---|---|
| LR-02 (nome da opção, citado na linha nova) | "Repetir do mês anterior" | transactions-004 |

## Telas
- Nenhuma: demanda de tipo knowledge, sem tela. [confirmed] (request.md, `kind: knowledge`)

## Mudanças no conhecimento
A linha de `context.md` é aplicada só no portão, pelo orquestrador, exatamente como escrita. A linha de `status.md` já está escrita no rascunho do módulo.

- `bezalel/context.md`, "Lacunas em aberto", linha 32: fechar a lacuna de recorrentes. [confirmed] (decisions/0009-recurring-only-repeat-previous-month.md, `status: accepted`; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 1; transactions-004, LR-01 a LR-04)
  - Item de origem: nenhum; só a lacuna muda. [confirmed] (resposta do usuário em 2026-11-27, item 1: "Só o item em aberto.")
  - Linha atual:
    `- [ ] [gap] Lançamentos recorrentes (salário, aluguel, assinaturas) entram no módulo de Lançamentos desde o início ou ficam para depois?`
  - Linha nova:
    `- [x] Lançamentos recorrentes (salário, aluguel, assinaturas) entram no módulo de Lançamentos desde o início ou ficam para depois? Resposta: nesta versão, os recorrentes não são gerados automaticamente; o módulo de Lançamentos oferece só "Repetir do mês anterior". A geração automática fica para uma versão futura e deve ser decidida antes de ser construída. [confirmed] (decisions/0009-recurring-only-repeat-previous-month.md, accepted; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 1; transactions-004, LR-01, LR-02 e LR-04)`
- `modules/transactions/status.md`, "Histórico": uma linha nova no fim, depois da linha da 0004. Nada mais muda (`state`, `updated`, "Requisitos", "O que existe", "Decisões tomadas", "Problemas conhecidos"). [confirmed] (resposta do usuário em 2026-11-27, item 2: "Sim, adiciona a linha no histórico.")
  - Linha nova:
    `- 2026-11-27 · 0005-close-recurring-gap · lacuna de recorrentes do context.md fechada com a decisão 0009; nada construído; estado continua not-started.`
- `bezalel/decisions/`: nenhuma mudança. [confirmed] (handoffs/01-orchestrator.md, risco 4)
- `modules/transactions/prd.md`: nenhuma mudança. [confirmed] (prd.md, linha 106)

## Respostas do usuário
- 2026-11-27 · resposta à spec v1: "1. Só o item em aberto. 2. Sim, adiciona a linha no histórico. Pode ir para o portão."

## Perguntas em aberto
- [x] 1. A lacuna não tem item de origem em `context.md`. Algum item ganha uma linha nova (por exemplo, em "Objetivo"), ou só a lacuna é marcada `[x]` com a evidência? Respondida em 2026-11-27: "Só o item em aberto."
- [x] 2. Acrescentar em `modules/transactions/status.md`, "Histórico", uma linha "2026-11-27 · 0005-close-recurring-gap · lacuna de recorrentes do context.md fechada com a decisão 0009; nada construído; estado continua not-started."? Respondida em 2026-11-27: "Sim, adiciona a linha no histórico."
