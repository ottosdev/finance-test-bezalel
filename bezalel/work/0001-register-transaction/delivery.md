---
demand: 0001-register-transaction
created: 2026-11-28
updated: 2026-11-28
spec_version: 3
plan_version: 2
approved: true
approved_on: 2026-11-28
verdict: approved
---

# 0001 · Registrar despesa ou receita com categoria e responsável: relatório

## Em resumo
Agora Otto ou Luana podem registrar, no navegador, uma receita ou uma despesa paga em dinheiro, débito ou Pix. O lançamento tem valor, data, descrição, uma das 16 categorias padrão compatível com o tipo, o responsável (Otto ou Luana) e uma observação opcional. Cada campo é validado com as mensagens do manual, na tela e de novo no servidor. O sistema pergunta antes de gravar um possível duplicado, mesmo quando dois envios iguais chegam ao mesmo tempo. Depois de gravar, mostra "Despesa registrada." ou "Receita registrada." e a lista simples do mês da data gravada. [confirmed] (spec.md, "Resumo"; handoffs 26 e 29; evals.md, rodada 2)

O app roda só na máquina local, sem login, com o PostgreSQL no Docker. Cartão de crédito e parcelas ficam para a 0002. [confirmed] (plan.md, "Fora do plano"; spec.md, "Fora do escopo")

## Entregue
| Requisito | Situação | Evidência |
|---|---|---|
| TRA-R01 | partial | Só despesa em dinheiro, débito ou Pix; sem cartão nem parcelas (vão para a 0002). AC-01, AC-02, AC-06; `tests/integration/register.test.ts`, `tests/e2e/register.spec.ts`; EV-22, EV-24 caught |
| TRA-R02 | done | AC-03, AC-22, AC-07; `tests/integration/register.test.ts`, `tests/e2e/register.spec.ts`; EV-23 caught (receita gravada sem forma de pagamento, mesmo com "pix" ou "credit_card" enviados ao servidor) |
| TRA-R03 | partial | Data de hoje no horário de Brasília e responsável vazio sem login entregues (AC-04, AC-05, AC-30; `tests/unit/dates.test.ts`, `tests/e2e/register.spec.ts`; EV-16, EV-24 caught). "1 parcela" não se aplica: sem cartão nesta demanda |
| TRA-R04 | done | AC-05, AC-23; `tests/e2e/register.spec.ts`, `tests/integration/register.test.ts`; EV-24 caught |
| TRA-R05 | partial | VL-01 a VL-12 e as duas mensagens do usuário, junto do campo, todas de uma vez, no navegador e no servidor (AC-08 a AC-26, AC-31; `tests/unit/validate.test.ts`, `tests/e2e/validation.spec.ts`; EV-01 a EV-26 caught). Faltam VL-13 a VL-16 (cartão, 0002) e VL-17 (mês fechado) |
| TRA-R06 | done | AC-01, AC-03, AC-33, AC-34; `tests/e2e/register.spec.ts`, `tests/e2e/month-list.spec.ts`; EV-15 caught |
| TRA-R07 | done | AC-27, AC-28, AC-29, AC-32; `tests/unit/duplicate.test.ts`, `tests/integration/register.test.ts` (inclui o bloco paralelo "EV-32"), `tests/e2e/duplicate.spec.ts`; EV-27 a EV-32 caught |
| TRA-R09 | partial | Lista simples do mês, na ordem da decisão 0007 (AC-33, AC-34, AC-35; `tests/integration/queries.test.ts`, `tests/e2e/month-list.spec.ts`). Sem parcelas, cancelados, visões nem navegação entre meses |

Fora desta demanda, sem mudança: TRA-R08, TRA-R10 a TRA-R19. [confirmed] (spec.md, "Fora do escopo")

## Testes e evals
- Testes: 210 passando, 0 falhando: 137 no Vitest (`pnpm test`) e 73 no Playwright (`pnpm test:e2e`, next build em `.next-e2e` + next start na 3100). `pnpm typecheck` sem erros. Rodados de novo pelo avaliador em 2026-11-28, com os mesmos números do [handoff 29](handoffs/29-qa.md); a porta 3100 ficou livre no fim. [confirmed] (saída dos comandos no fechamento)
- ACs cobertos: 35 de 35 (AC-01 a AC-35), mais PB-01 a PB-08 e PL-01. [confirmed] ([handoff 26](handoffs/26-qa.md); [handoff 29](handoffs/29-qa.md))
- Evals: 32 casos, 32 caught, 0 escaped, em 2 rodadas ([evals.md](evals.md)). Na rodada 1, EV-32 escapou: dois envios iguais ao mesmo tempo eram gravados os dois. A correção está no [handoff 28](handoffs/28-developer.md), com teste no [handoff 29](handoffs/29-qa.md), e o caso foi caught na rodada 2. [confirmed] (evals.md, "Rodadas")

## Decisões tomadas
- [0016 · O momento do registro é um campo único, gravado pelo servidor, usado pelo RL-12 e pela ordem da lista](../../decisions/0016-registered-at-single-field.md) (accepted)
- [0017 · Esquema base de lançamentos e categorias](../../decisions/0017-transactions-categories-base-schema.md) (accepted)
- [0018 · Validação num módulo único, usado no navegador e no servidor, com um catálogo único de mensagens](../../decisions/0018-shared-validation-module.md) (accepted)
- Seguidas, já aceitas antes: [0001](../../decisions/0001-no-login-manual-responsible.md) (sem login, responsável vazio; registra o desvio "sem controle de acesso" pedido pela spec), [0003](../../decisions/0003-typist-not-recorded.md), [0004](../../decisions/0004-today-in-brasilia-time.md), [0005](../../decisions/0005-trim-description-and-reason.md), [0006](../../decisions/0006-duplicate-check-ignores-spaces-and-case.md) e [0007](../../decisions/0007-month-list-order.md). [confirmed] (plan.md, "Decisões")
- Escolhas do usuário durante a construção, sem arquivo de decisão: coluna `position` nas categorias, na ordem da tabela 3.2; driver `postgres` (postgres.js), a revisar quando usar o Neon; `agentRules: false` no `next.config.ts`; Playwright com next build + next start na 3100, nunca `next dev`; sem título na aba; as 4 dependências do shadcn/ui aceitas. [confirmed] (request.md, "Mensagens posteriores", 2026-11-27, respostas aos handoffs 09, 10, 23 e 25)

## Como rodar
- `pnpm install` [confirmed] (package.json)
- `cp .env.example .env`: aponta para o banco local, sem senha. [confirmed] (.env.example)
- `pnpm db:up`: sobe os dois PostgreSQL 17 no Docker (desenvolvimento na 55432, testes na 55433, em memória). `pnpm db:down` para. [confirmed] (package.json; docker-compose.yml)
- `pnpm db:migrate`: cria as tabelas e as 16 categorias no banco de desenvolvimento. [confirmed] (package.json; drizzle.config.ts; handoff 09)
- `pnpm dev`, ou `pnpm build` e depois `pnpm start`. Abra `/`: ele vai para a lista do mês atual. [confirmed] (package.json; handoff 25)
- Testes: `pnpm test` (Vitest, limpa e migra o banco de testes); `pnpm test:e2e:install` uma vez, depois `pnpm test:e2e` (Playwright, build próprio em `.next-e2e`, porta 3100); `pnpm typecheck`. Não há lint. [confirmed] (package.json; vitest.config.ts; playwright.config.ts; handoff 09)

## Itens em aberto e riscos
- Tipo desconhecido (ex.: "transfer") enviado direto ao servidor, sem passar pela tela, recebe erro 500 e nada é gravado. A spec não tem mensagem para isso, e a tela nunca envia esse valor. O usuário aceitou como está em 2026-11-28 ("1. Aceito como está."). Problema conhecido aceito: vai para "Problemas conhecidos" de transactions/status.md. [confirmed] (evals/dup-probes-r2.out, "type 'transfer'": http=500, rows=0; request.md, "Mensagens posteriores", 2026-11-28)
- "Passado sem limite" aceita datas como 01/01/0001, e a lista desse mês abre com o título "Janeiro de 1". O usuário aceitou como está nesta demanda, sem limite inferior, em 2026-11-28 ("2. Aceito como está nesta demanda, sem limite."). Problema conhecido aceito: vai para "Problemas conhecidos" de transactions/status.md; um limite inferior, se o usuário quiser, precisa de uma demanda e de uma regra nova no PRD. [confirmed] (evals/server-probes-r2.out, "date 01/01/0001"; evals/dup-probes-r2.out, "list 0001-01"; request.md, "Mensagens posteriores", 2026-11-28)
- Cartão de crédito, parcelas, VL-13 a VL-16 e TRA-R08: vão para a demanda 0002-card-expense-installments, ainda não aberta. [confirmed] (request.md, "Mensagens posteriores", divisão proposta)
- VL-17 e TRA-R14 (mês fechado): esperam o fechamento do mês existir. [confirmed] (spec.md, "Fora do escopo")
- Sem login: o app não tem controle de acesso e fica só na máquina local. Publicar na Vercel ou usar o Neon exige antes o módulo auth. [confirmed] (decisão 0001; plan.md, "Riscos"; stack.md, "Autenticação")
- PL-01 (valor mal formado, como letras, "1.23,45" ou ponto como decimal, mostra VL-01 "Informe o valor.") existe só no plano. O usuário decidiu levá-lo ao TRA-R05 do PRD de transactions numa demanda de conhecimento depois, e não no fechamento desta demanda: "Sim, leve a PL-01 para o PRD numa demanda de conhecimento depois; registre isso nos itens em aberto do relatório." Até lá, a regra vale pelo plano desta demanda e pelos testes, e a 0002 deve lê-la daqui ou do plano. [confirmed] (plan.md, "Conhecimento a atualizar"; request.md, "Mensagens posteriores", 2026-11-28, resposta no portão de fechamento)
- Driver `postgres` e trava `pg_advisory_xact_lock`: revisar quando houver Neon. A trava é por transação e deve funcionar com o pooler em modo transação, mas isso não foi testado. [inferred] (handoff 28, "Riscos"; resposta do usuário, 2026-11-27, resposta ao handoff 09, item 2)
- Testes de fluxo rodados perto da meia-noite de Brasília podem trocar o "hoje" no meio da rodada (AC-15, PB-01). Risco só dos testes, não do app. [inferred] (handoffs 24 e 26)
- As respostas e aprovações dos portões desta demanda estão marcadas no request.md como simuladas ("[teste da Fase 6/7, respostas simuladas]"). Este relatório as segue como estão; o OK de fechamento deve vir do próprio usuário. [confirmed] (request.md, "Mensagens posteriores")

## Mudanças no conhecimento
Só listadas: aplicar depois do OK do usuário, como estão escritas.

**`knowledge/modules/transactions/status.md`**
- frontmatter: `state: not-started` → `state: in-progress`; `updated: 2026-11-28`.
- TRA-R01 → partial | "0001-register-transaction: despesa em dinheiro, débito ou Pix; sem cartão nem parcelas (0002). AC-01, AC-02 em tests/integration/register.test.ts e tests/e2e/register.spec.ts; EV-22 caught"
- TRA-R02 → done | "0001-register-transaction: AC-03, AC-22 em tests/integration/register.test.ts e tests/e2e/register.spec.ts; EV-23 caught"
- TRA-R03 → partial | "0001-register-transaction: data de hoje em Brasília e responsável vazio sem login (AC-04, AC-05, AC-30; tests/e2e/register.spec.ts; EV-16 caught); 1 parcela espera a 0002"
- TRA-R04 → done | "0001-register-transaction: AC-05, AC-23 em tests/e2e/register.spec.ts e tests/integration/register.test.ts; EV-24 caught"
- TRA-R05 → partial | "0001-register-transaction: VL-01 a VL-12 e as duas mensagens do usuário, na tela e no servidor (AC-08 a AC-26, AC-31; tests/unit/validate.test.ts, tests/e2e/validation.spec.ts; EV-01 a EV-26 caught); faltam VL-13 a VL-16 (0002) e VL-17 (mês fechado)"
- TRA-R06 → done | "0001-register-transaction: AC-01, AC-03, AC-33, AC-34 em tests/e2e/register.spec.ts e tests/e2e/month-list.spec.ts; EV-15 caught"
- TRA-R07 → done | "0001-register-transaction: AC-27 a AC-29, AC-32 em tests/unit/duplicate.test.ts, tests/integration/register.test.ts (envios em paralelo) e tests/e2e/duplicate.spec.ts; EV-27 a EV-32 caught"
- TRA-R09 → partial | "0001-register-transaction: lista simples do mês, na ordem da 0007 (AC-33 a AC-35; tests/integration/queries.test.ts, tests/e2e/month-list.spec.ts); sem parcelas, cancelados nem navegação entre meses"
- "O que existe": trocar "Nada ainda..." por:
  - "Telas: `/` vai para a lista do mês atual; `/lancamentos/AAAA-MM` (lista simples do mês); `/lancamentos/nova-despesa` e `/lancamentos/nova-receita` (src/app/, src/components/transaction-form.tsx, src/components/month-list.tsx). [confirmed] (0001-register-transaction)"
  - "Gravação: Server Action `registerTransactionAction` que chama src/server/transactions/register.ts (valida de novo, checa VL-11 e duplicado sob `pg_advisory_xact_lock`, grava o momento do registro). [confirmed] (0001-register-transaction, handoff 28)"
  - "Núcleo comum ao navegador e ao servidor: src/lib/money.ts, src/lib/dates.ts, src/domain/transactions/messages.ts, validate.ts e duplicate.ts. [confirmed] (0001-register-transaction; decisão 0018)"
  - "Banco: tabela de lançamentos (centavos inteiros, receita sem forma de pagamento, momento do registro) em src/db/schema.ts e drizzle/0000_base.sql. [confirmed] (0001-register-transaction; decisões 0016, 0017)"
  - "Testes: 137 Vitest e 73 Playwright em tests/, todos passando em 2026-11-28. [confirmed] (0001-register-transaction, delivery.md)"
- "Decisões tomadas": acrescentar as linhas de 0016, 0017 e 0018, com link para `../../../decisions/`, "(accepted; 0001; ...)": 0016 (TRA-R07, TRA-R09), 0017 (TRA-R01, TRA-R02, TRA-R04), 0018 (TRA-R05).
- "Problemas conhecidos": acrescentar:
  - "Tipo desconhecido enviado direto ao servidor (ex.: 'transfer') dá erro 500, sem gravar nada; sem mensagem na spec. Aceito pelo usuário em 2026-11-28. [confirmed] (0001-register-transaction, evals/dup-probes-r2.out)"
  - "Sem limite inferior de data: 01/01/0001 é aceita e a lista abre como 'Janeiro de 1'. Aceito pelo usuário nesta demanda em 2026-11-28. [confirmed] (0001-register-transaction, EV-15)"
  - "Sem login, o app não tem controle de acesso; publicar exige o módulo auth. [confirmed] (decisão 0001)"
- "Histórico": acrescentar "2026-11-28 · 0001-register-transaction · construída e avaliada: receita e despesa em dinheiro, débito ou Pix, validações VL-01 a VL-12, aviso de duplicado e lista simples do mês; 210 testes passando, 32 de 32 evals caught; TRA-R02, R04, R06, R07 done; TRA-R01, R03, R05, R09 partial; estado in-progress."

**`knowledge/modules/categories/`** (o módulo não tem prd.md nem status.md)
- Criar `status.md` a partir do template de status: `state: in-progress`, `updated: 2026-11-28`; "Requisitos": "Sem PRD ainda"; "O que existe": "Tabela de categorias com as 16 categorias padrão da tabela 3.2 (código do manual como chave, nome, tipo, `position` na ordem da tabela, todas ativas), por migration (drizzle/0000_base.sql, drizzle/0001_seed_categories.sql); consulta das ativas por tipo (src/server/categories/list-active-by-type.ts); sem tela de cadastro. [confirmed] (0001-register-transaction; tests/integration/schema.test.ts, tests/integration/queries.test.ts; AC-07)"; "Decisões tomadas": 0017; "Problemas conhecidos": "Nenhum"; "Histórico": "2026-11-28 · 0001-register-transaction · status criado; 16 categorias padrão carregadas e usadas no registro; cadastro (RC-01 a RC-06) fora; estado in-progress."
- `index.md`, "Arquivos do módulo": a linha de status.md passa de "(criado em uma etapa posterior)" para "(criado na 0001-register-transaction)".

**`knowledge/index.md`**
- transactions: Estado `not-started` → `in-progress`.
- categories: Estado `not-started` → `in-progress`.
- frontmatter `updated: 2026-11-28`.

**`stack.md`**
- frontmatter `updated: 2026-11-28`.
- Linha "Banco de dados": "PostgreSQL. Desenvolvimento e testes: PostgreSQL 17 local no Docker (docker-compose.yml: `db`/finance_dev na 127.0.0.1:55432; `db-test`/finance_test na 127.0.0.1:55433, em memória, limpo antes de cada rodada). Neon só quando publicar." [confirmed] (resposta do usuário, 2026-11-27, respostas ao plano v1, item 2; docker-compose.yml)
- Linha "Acesso a dados": acrescentar "driver `postgres` (postgres.js 4.1.1), a revisar quando usar o Neon". [confirmed] (resposta do usuário, 2026-11-27, resposta ao handoff 09, item 2; package.json)
- Linha "Interface": acrescentar "componentes do shadcn/ui em src/components/ui, com `cn` 0.5.2, `radix-ui` 1.8.1, `class-variance-authority` 0.7.1 e `lucide-react` 1.81.0, versões fixas". [confirmed] (resposta do usuário, 2026-11-27, respostas aos handoffs 23 e 25, item 2: "Aceito as 4 dependências; registre no stack.md no fechamento."; package.json)
- "Comandos": trocar as três linhas `[gap]` por, todas [confirmed] (package.json):
  - Instalar: `pnpm install` (pnpm 11.22.0, Node 22 ou mais; `pnpm-workspace.yaml` libera o build do esbuild)
  - Banco: `pnpm db:up` (Docker) e `pnpm db:down`; migrar: `pnpm db:migrate` (lê `DATABASE_URL` do `.env`, copiado de `.env.example`)
  - Rodar: `pnpm dev`, ou `pnpm build` e `pnpm start`
  - Testar: `pnpm test` (Vitest contra o banco de testes); `pnpm test:e2e` (Playwright: next build em `.next-e2e` + next start na 3100, nunca `next dev`; antes, uma vez, `pnpm test:e2e:install`); `pnpm typecheck`. Sem lint.
- "Restrições em detalhe": acrescentar:
  - "`agentRules: false` no next.config.ts: o Next 16 não escreve AGENTS.md na raiz, porque as instruções do projeto ficam em bezalel/. [confirmed] (resposta do usuário, 2026-11-27, resposta ao handoff 09, item 3)"
  - "O `next dev` do usuário é dele: testes e agentes usam build próprio (`NEXT_DIST_DIR=.next-e2e`) e porta própria, e nunca o param. [confirmed] (resposta do usuário, 2026-11-27, resposta ao handoff 10, item 4)"
  - "Sem publicação até existir login: Vercel e Neon só depois do módulo auth. [confirmed] (respostas ao plano v1, item 4; decisão 0001)"

## Perguntas para o portão de fechamento
Nenhuma. A pergunta sobre o PL-01 foi respondida em 2026-11-28 e está em "Itens em aberto e riscos".

## Veredito
- approved: 210 testes e 32 de 32 evals passando, e os dois problemas conhecidos foram aceitos pelo usuário. O PRD não muda neste fechamento. Falta o usuário aprovar este relatório e as mudanças no conhecimento.
