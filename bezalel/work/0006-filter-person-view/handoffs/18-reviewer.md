---
demand: 0006-filter-person-view
from: reviewer
to: orchestrator
mode:
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: blocked
---

# Handoff 18 · reviewer → orquestrador

## O que foi feito
- Lidos: report.md, handoffs 08 a 17, spec v2, plano v2, decisão 0019, status.md de transactions, os 7 arquivos de src/ e os 4 de testes da demanda.
- Spec: amostra ponta a ponta de AC-11, AC-15, AC-13, AC-10, AC-12, AC-09, AC-14, AC-07, AC-08 (código em person-view.ts:58-79, transaction-form.tsx:119-120, list-month.ts:24-34, month-list.tsx:86-89; teste em tests/e2e/person-view.spec.ts:322-469). Todos batem com a spec. [confirmed]
- Escopo: os 11 arquivos alterados estão nas tarefas T-01 a T-08; nenhum campo, tela ou filtro a mais. [confirmed]
- Plano: decisão 0019 seguida (visao no endereço, filtro no servidor, `router.replace`, "Voltar" no mês atual). [confirmed]
- Textos: "Otto", "Luana", "Casal" em person-view.ts:22-24; mensagens de sucesso vêm do catálogo (month-list.tsx:73). [confirmed]
- Testes: nenhum `.skip`, `.only`, `.todo` ou `.fixme` em tests/ (Grep). [confirmed]
- Checagens: `pnpm typecheck` saída 0; `pnpm test` 167 passaram, 9 arquivos, igual ao relatório. [confirmed]

## O que não foi feito
- `pnpm test:e2e` (96) e a build não foram rodados de novo: vale o handoff 14.
- AC-01 a AC-06 conferidos só pela leitura dos testes, sem rodar.

## Falhas
- R-01 · Relatório · must · report.md:54, 59-62, 64: "Mudanças no conhecimento" traz linhas que o fechamento não pode aplicar (o /bezalel:done proíbe mudar `bezalel/decisions/` e não abre demandas): data da 0019, decisões novas 0020 a 0022 e "Nova demanda separada". A linha 54 ainda põe no status.md links para 0020-0022, que não vão existir. O usuário aprovaria mudanças que não acontecem, e o princípio 4 (decisões registradas antes de fechar) fica aberto sem aviso. Sugestão: tirar essas linhas da lista, deixar em "Mudanças no conhecimento" só status.md, index.md e stack.md (a 0019 sim, sem 0020-0022), e levar a data da 0019, as 0020-0022 e a demanda do `pnpm dev` para "Pendências e riscos", com a pergunta P1 abaixo. Cause: report.
- R-02 · Relatório · should · report.md:42 e 55-56: o grupo de visões sem nome acessível, aceito pelo usuário, não entra em "Problemas conhecidos" do status.md; só os dois riscos de segurança entram. Sugestão: uma linha a mais em "Problemas conhecidos". Cause: report.
- T-01 · Testes · should · tests/e2e/person-view.spec.ts:363 e :446: AC-09 e AC-14 exigem que `/` leve a `/lancamentos/2026-11`, pelo relógio real do servidor; a partir de 01/12/2026 os dois falham. Sugestão: comparar com `monthKey(todayIsoBrasilia())`, como prototype-behaviours.spec.ts:42 e o R1 (person-view.spec.ts:566) já fazem, e manter a checagem dos 5 lançamentos só quando o mês atual é novembro, ou abrir a lista de novembro direto. Cause: test.
- C-01 · Código · should · src/components/month-list.tsx:46-49: `formHref` repete a regra do endereço de `monthListHref` (src/domain/transactions/person-view.ts:67-79): `visao` só para otto e luana, em dois lugares, um com URLSearchParams e outro concatenando texto. Sugestão: uma função no módulo das visões que receba o caminho. Cause: code.
- C-02 · Código · should · src/domain/transactions/person-view.ts:28-30: `personViewLabel` só é usada em tests/unit/person-view.test.ts; o código de produção não a chama (Grep). Sugestão: tirar a função e testar os rótulos por `PERSON_VIEWS`, ou usá-la na tela. Cause: code.

## Perguntas em aberto
- P1. O fechamento não pode escrever em `bezalel/decisions/`. Como registrar a data da 0019 e as decisões 0020 a 0022 (respostas 1 a 3 da spec), que o plano e o princípio 4 pedem antes de fechar? Sugestão: uma demanda de conhecimento só para isso, como a 0004, aberta com `/bezalel:demand`; a 0006 fecha com essa pendência escrita no relatório e no status.

## Riscos e pedidos fora da pasta da demanda
- Achados da segurança (pnpm dev sem `--hostname`, esbuild) estão no handoff 16 e não são repetidos aqui.

## Verdict
- blocked: R-01 (must, report), o evaluator reescreve o relatório no modo `report`, com a resposta do usuário à P1. T-01, C-01, C-02 e R-02 são should: corrigir ou aceitar.
