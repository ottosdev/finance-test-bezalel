---
demand: 0006-filter-person-view
created: 2026-11-28
updated: 2026-11-28
spec_version: 2
plan_version: 2
approved: true
approved_on: 2026-11-28
verdict: approved
---

# 0006 · Filtrar a lista do mês pela visão Otto, Luana ou Casal: entrega

## Em resumo
Na lista do mês, o usuário agora escolhe a visão "Otto", "Luana" ou "Casal". "Otto" e "Luana" mostram só os lançamentos em que a pessoa é a responsável. "Casal" mostra todos. A lista abre em "Casal". A visão escolhida continua depois de registrar, ao recarregar a página e ao ir para outro mês. Se o lançamento novo é de alguém fora da visão escolhida, a lista passa para "Casal" e destaca a linha nova junto da mensagem. É o único filtro da lista, e a lista não mostra totais. [confirmed] (spec.md, "Resumo"; handoffs/12-developer.md; handoffs/21-qa.md)

## Entregue
| Requisito | Situação | Evidência |
|---|---|---|
| TRA-R10 | done | 0006: AC-01 a AC-15 em tests/e2e/person-view.spec.ts; AC-01 a AC-03, AC-07, AC-09 a AC-12, AC-14, AC-15 em tests/unit/person-view.test.ts (com 5 testes de `viewHref`); AC-01 a AC-03, AC-05, AC-08, AC-09 em tests/integration/queries.test.ts; AC-07 em tests/e2e/month-list.spec.ts; EV-01 a EV-27 caught |
| TRA-R09 | partial (não muda) | 0006: a lista simples do mês respeita a visão, na ordem da 0007 (AC-01 a AC-05; EV-11, EV-13, EV-14 caught). Continuam faltando parcelas, cancelados e navegação entre meses |
| TRA-R06 | done (não muda) | 0006: depois de gravar, a volta para a lista leva a visão, ou "Casal" se o responsável está fora dela (AC-10 a AC-13, AC-15 em tests/e2e/person-view.spec.ts; EV-19, EV-23 a EV-26 caught) |

## Testes e evals
- Testes: 268 passando, 0 falhando: 172 em `pnpm test` (unidade e integração, 9 arquivos) e 96 em `pnpm test:e2e`. `pnpm typecheck` e `NEXT_DIST_DIR=.next-e2e pnpm build` passam sem erro. [confirmed] (handoffs/20-qa.md; handoffs/21-qa.md)
- Correções depois da revisão, como o usuário pediu (request.md, "Mensagens posteriores", 2026-11-28):
  - C-01: a regra do endereço com `visao` fica agora num lugar só, a `viewHref` em src/domain/transactions/person-view.ts. Os botões "Nova despesa" e "Nova receita" usam essa função. Os endereços não mudaram. [confirmed] (handoffs/19-developer.md)
  - C-02: a função `personViewLabel` saiu, porque não era usada na tela. Os testes leem os rótulos de `PERSON_VIEWS`. [confirmed] (handoffs/19-developer.md; handoffs/20-qa.md)
  - T-01 e R1: AC-09, AC-14 e R1 não dependem mais de o mês atual ser novembro de 2026. Comparam com o mês atual e checam os lançamentos de novembro direto em `/lancamentos/2026-11`. [confirmed] (handoffs/20-qa.md; handoffs/21-qa.md)
  - Mais 5 testes de unidade da `viewHref` (AC-09 a AC-12). [confirmed] (handoffs/20-qa.md)
- O ramo "fora de novembro" de AC-09, AC-14 e R1 não rodou hoje (28/11/2026). Ele só roda a partir de 01/12/2026. [inferred] (handoffs/21-qa.md, "Riscos"; relógio real do servidor)
- ACs cobertos: 15 de 15. Os ACs da 0001 (AC-33 a AC-35) continuam verdes. O teste da 0001 que exigia "nenhuma visão" foi trocado pela checagem do AC-07 desta demanda (T-08). [confirmed] (handoffs/21-qa.md; handoffs/13-qa.md)
- Evals: 27 casos, 27 caught, 0 escaped, em 1 rodada ([evals.md](evals.md)). São 18 casos no servidor (valores ruins de `visao`, outros filtros no endereço, `/` volta a "Casal", bordas do mês, filtro pelo responsável e não pela descrição, visão vazia, "Voltar"), 8 na tela (registrar fora da visão e recarregar, trocar de visão, voltar do navegador, cliques rápidos, erro no meio, recarregar o formulário) e 1 no banco. [confirmed] (evals/probes.out; handoffs/15-evaluator.md)
- As sondas rodaram antes de C-01 e C-02 e não foram rodadas de novo. As duas mudanças não alteram os endereços, e os 96 testes de fluxo passam depois delas. [inferred] (handoffs/19-developer.md; handoffs/21-qa.md)
- Segurança: 5 verificações (segredos, injeção, dados no cliente e em log, regra do `.env`, `pnpm audit`). Nesta demanda: 0 achados altos, 0 médios e 0 baixos. Há 2 riscos de antes da demanda (ver "Pendências e riscos"). [confirmed] (handoffs/16-security.md)

## Decisões tomadas
- [0019 · A visão escolhida fica no endereço da página, no parâmetro `visao`](../../decisions/0019-person-view-in-url.md) (accepted no gate do plano, 2026-11-28). Inclui as respostas 1 a 3 do plano: "Voltar" mantém a visão, um valor desconhecido abre em "Casal" sem mensagem, e trocar de visão não cria passo no histórico.
- As respostas 1 a 3 da spec ainda não têm arquivo em `bezalel/decisions/`. Elas vão para uma demanda de conhecimento separada (ver "Pendências e riscos"). [confirmed] (request.md, "Mensagens posteriores", 2026-11-28; Glob em bezalel/decisions/, último arquivo 0019)

## Como rodar
- `pnpm install`; `pnpm db:up`; `pnpm db:migrate`; `pnpm dev` (ou `pnpm build` e `pnpm start`). Depois, abrir `/`, que leva à lista do mês atual em "Casal". [confirmed] (stack.md, "Comandos")
- Testes: `pnpm typecheck`; `pnpm test`; `pnpm test:e2e` (rodar `pnpm test:e2e:install` uma vez antes). [confirmed] (stack.md, "Comandos")
- Nenhum pacote, comando, tabela ou migration nova nesta demanda. [confirmed] (plan.md, "Abordagem"; handoffs/16-security.md, "Pacotes")

## Pendências e riscos
- Registro de decisões, para uma demanda de conhecimento separada. O usuário decidiu: "Uma demanda de conhecimento separada depois, como sugerido; anote no delivery.md e no status.md." (2026-11-28). Essa demanda deve:
  - preencher `date: 2026-11-28` na decisão 0019, que hoje tem `date:` vazio. Ela foi aceita no gate do plano nesse dia;
  - registrar a resposta 1 da spec: sem escolha feita, a lista do mês abre em "Casal" (AC-09);
  - registrar a resposta 2 da spec: a visão escolhida se mantém ao registrar, ao recarregar e ao ir para outro mês. Abrir o app de novo por `/` começa em "Casal" (AC-10, AC-13, AC-14);
  - registrar a resposta 3 da spec: se o lançamento registrado é de alguém fora da visão, a lista volta em "Casal" com a linha nova destacada junto da mensagem, sem aviso extra (AC-11, AC-12, AC-15).
  
  Até essa demanda fechar, o princípio 4 fica aberto para a 0006. A pendência entra em "Problemas conhecidos" do status. [confirmed] (request.md, "Mensagens posteriores", 2026-11-28; handoffs/18-reviewer.md, R-01 e P1; plan.md, "Conhecimento a atualizar")
- `pnpm dev` roda `next dev` sem `--hostname` (package.json:15). O app escuta em todas as interfaces, e a rede local pode ler os lançamentos sem login. O risco vem da 0001. Vai para uma demanda separada, para limitar o dev a 127.0.0.1, como o usuário decidiu: "Limitar o dev a 127.0.0.1 numa demanda separada. Pode seguir." (2026-11-28). Entra em "Problemas conhecidos" do status. [inferred] (handoffs/16-security.md, "Riscos"; request.md, "Mensagens posteriores", 2026-11-28)
- `pnpm audit` acusa 1 risco moderate: esbuild <=0.24.2 (GHSA-67mh-4wv8-2f99), via drizzle-kit, uma dependência de desenvolvimento da 0001. O ataque pede o servidor de desenvolvimento do esbuild, que o drizzle-kit não sobe. O usuário não decidiu nada sobre ele. Fica registrado como risco de antes da demanda, em "Problemas conhecidos" do status. [inferred] (handoffs/16-security.md, "Riscos")
- O grupo de botões da visão não tem nome acessível (`role="group"` sem `aria-label`), porque a spec não tem esse texto (P4, sem rótulo). O usuário decidiu deixar assim nesta demanda: "Deixe assim nesta demanda." (2026-11-28). Entra em "Problemas conhecidos" do status e fica para uma demanda futura, se o usuário quiser. [confirmed] (handoffs/12-developer.md, "Riscos"; request.md, "Mensagens posteriores", 2026-11-28)
- Navegação entre meses, cancelados, cancelamento e edição precisam levar `visao` adiante quando forem construídos (consequência da 0019). Fica para as demandas de TRA-R09 e TRA-R12. [confirmed] (plan.md, "Riscos"; decisão 0019)
- A visão padrão ligada ao usuário com login fica para o módulo auth, que ainda não tem chunks. [confirmed] (spec.md, "Fora do escopo"; decisão 0001)

## Mudanças no conhecimento
- `knowledge/modules/transactions/status.md`: TRA-R10 → done (evidência: "0006-filter-person-view: filtro Otto, Luana e Casal na lista do mês, único filtro (AC-01 a AC-15 em tests/e2e/person-view.spec.ts, tests/unit/person-view.test.ts, tests/integration/queries.test.ts e tests/e2e/month-list.spec.ts); EV-01 a EV-27 caught")
- `knowledge/modules/transactions/status.md`: TRA-R09 continua partial; acrescentar à evidência "; 0006-filter-person-view: a lista respeita a visão Otto, Luana ou Casal (AC-01 a AC-05; EV-11, EV-13, EV-14 caught)"
- `knowledge/modules/transactions/status.md`: TRA-R06 continua done; acrescentar à evidência "; 0006-filter-person-view: a volta depois de gravar leva a visão, ou 'Casal' se o responsável está fora dela (AC-10 a AC-13, AC-15; EV-19, EV-23 a EV-26 caught)"
- `knowledge/modules/transactions/status.md`: state continua in-progress
- `knowledge/modules/transactions/status.md`, "O que existe": na linha "Telas", trocar "`/lancamentos/AAAA-MM` (lista simples do mês)" por "`/lancamentos/AAAA-MM` (lista simples do mês, com a escolha de visão Otto, Luana ou Casal no parâmetro `visao`; sem o parâmetro, 'Casal')"
- `knowledge/modules/transactions/status.md`, "O que existe": acrescentar "- Visões: src/domain/transactions/person-view.ts (as três visões, leitura de `visao`, visão de volta depois de gravar, endereço com a visão em `viewHref` e `monthListHref`); a consulta do mês filtra pelo responsável no servidor (src/server/transactions/list-month.ts); os formulários e o 'Voltar' levam a visão. [confirmed] (0006-filter-person-view; decisão 0019)"
- `knowledge/modules/transactions/status.md`, "O que existe": trocar a linha "Testes" por "- Testes: 172 Vitest e 96 Playwright em tests/, todos passando em 2026-11-28. [confirmed] (0006-filter-person-view, delivery.md)"
- `knowledge/modules/transactions/status.md`, "Decisões tomadas": acrescentar "- [0019 · A visão escolhida fica no endereço da página, no parâmetro `visao`](../../../decisions/0019-person-view-in-url.md) (accepted; 0006; TRA-R10)"
- `knowledge/modules/transactions/status.md`, "Problemas conhecidos": acrescentar "- Pendente da 0006: a decisão 0019 está sem data (`date:` vazio; aceita em 2026-11-28), e as respostas 1 a 3 da spec da 0006 ainda não estão em `bezalel/decisions/` (visão padrão 'Casal'; visão mantida ao registrar, recarregar e trocar de mês; lançamento fora da visão volta em 'Casal' com a linha nova destacada). O usuário decidiu registrá-las numa demanda de conhecimento separada (2026-11-28). Até lá, o princípio 4 fica aberto para a 0006. [confirmed] (0006-filter-person-view, delivery.md, 'Pendências e riscos')"
- `knowledge/modules/transactions/status.md`, "Problemas conhecidos": acrescentar "- Risco: `pnpm dev` roda `next dev` sem `--hostname` (package.json:15) e escuta em todas as interfaces; a rede local pode ler os lançamentos sem login. O usuário pediu uma demanda separada para limitar o dev a 127.0.0.1 (2026-11-28). [inferred] (0006-filter-person-view, handoffs/16-security.md)"
- `knowledge/modules/transactions/status.md`, "Problemas conhecidos": acrescentar "- Risco de antes da 0006: `pnpm audit` acusa esbuild <=0.24.2 (GHSA-67mh-4wv8-2f99, moderate) via drizzle-kit, dependência de desenvolvimento; o ataque pede o servidor de desenvolvimento do esbuild, que o drizzle-kit não sobe. Sem decisão do usuário. [inferred] (0006-filter-person-view, handoffs/16-security.md)"
- `knowledge/modules/transactions/status.md`, "Problemas conhecidos": acrescentar "- O grupo de botões da visão na lista do mês (`role="group"`) não tem nome acessível, porque a spec não tem esse texto. Aceito pelo usuário na 0006 (2026-11-28); fica para uma demanda futura, se o usuário quiser. [confirmed] (0006-filter-person-view, handoffs/12-developer.md)"
- `knowledge/modules/transactions/status.md`, "Histórico": acrescentar "- 2026-11-28 · 0006-filter-person-view · construída e avaliada: escolha de visão Otto, Luana ou Casal na lista do mês, no endereço (`visao`), abrindo em 'Casal' e mantida ao registrar, recarregar e trocar de mês; 268 testes passando, 27 de 27 evals caught; TRA-R10 done; TRA-R09 continua partial; estado in-progress; data da 0019 e respostas 1 a 3 da spec pendentes para uma demanda de conhecimento separada."
- `knowledge/index.md`: nenhuma mudança (transactions continua in-progress)
- `stack.md`: nenhuma mudança (a demanda não adicionou pacote nem comando; handoffs/16-security.md, "Pacotes")

## Veredito
- approved: os 15 ACs têm teste verde (268 testes), os 27 evals foram caught, a segurança não achou nada nesta demanda, e os achados da revisão foram corrigidos. No gate de fechamento, o usuário decide se aprova esta entrega e as "Mudanças no conhecimento". O registro das decisões fica para uma demanda de conhecimento separada.
