---
module: transactions
name: Lançamentos
state: in-progress
updated: 2026-11-28
---

# Lançamentos: status

## Requisitos

| Id | Situação | Evidência |
|---|---|---|
| TRA-R01 | partial | 0001-register-transaction: despesa em dinheiro, débito ou Pix; sem cartão nem parcelas (0002). AC-01, AC-02 em tests/integration/register.test.ts e tests/e2e/register.spec.ts; EV-22 caught |
| TRA-R02 | done | 0001-register-transaction: AC-03, AC-22 em tests/integration/register.test.ts e tests/e2e/register.spec.ts; EV-23 caught |
| TRA-R03 | partial | 0001-register-transaction: data de hoje em Brasília e responsável vazio sem login (AC-04, AC-05, AC-30; tests/e2e/register.spec.ts; EV-16 caught); 1 parcela espera a 0002 |
| TRA-R04 | done | 0001-register-transaction: AC-05, AC-23 em tests/e2e/register.spec.ts e tests/integration/register.test.ts; EV-24 caught |
| TRA-R05 | partial | 0001-register-transaction: VL-01 a VL-12 e as duas mensagens do usuário, na tela e no servidor (AC-08 a AC-26, AC-31; tests/unit/validate.test.ts, tests/e2e/validation.spec.ts; EV-01 a EV-26 caught); faltam VL-13 a VL-16 (0002) e VL-17 (mês fechado) |
| TRA-R06 | done | 0001-register-transaction: AC-01, AC-03, AC-33, AC-34 em tests/e2e/register.spec.ts e tests/e2e/month-list.spec.ts; EV-15 caught; 0006-filter-person-view: a volta depois de gravar leva a visão, ou 'Casal' se o responsável está fora dela (AC-10 a AC-13, AC-15; EV-19, EV-23 a EV-26 caught) |
| TRA-R07 | done | 0001-register-transaction: AC-27 a AC-29, AC-32 em tests/unit/duplicate.test.ts, tests/integration/register.test.ts (envios em paralelo) e tests/e2e/duplicate.spec.ts; EV-27 a EV-32 caught |
| TRA-R08 | pending | [gap] nada construído ainda |
| TRA-R09 | partial | 0001-register-transaction: lista simples do mês, na ordem da 0007 (AC-33 a AC-35; tests/integration/queries.test.ts, tests/e2e/month-list.spec.ts); sem parcelas, cancelados nem navegação entre meses; 0006-filter-person-view: a lista respeita a visão Otto, Luana ou Casal (AC-01 a AC-05; EV-11, EV-13, EV-14 caught) |
| TRA-R10 | done | 0006-filter-person-view: filtro Otto, Luana e Casal na lista do mês, único filtro (AC-01 a AC-15 em tests/e2e/person-view.spec.ts, tests/unit/person-view.test.ts, tests/integration/queries.test.ts e tests/e2e/month-list.spec.ts); EV-01 a EV-27 caught |
| TRA-R11 | pending | [gap] nada construído ainda |
| TRA-R12 | pending | [gap] nada construído ainda |
| TRA-R13 | pending | [gap] nada construído ainda |
| TRA-R14 | pending | [gap] nada construído ainda |
| TRA-R15 | pending | [gap] nada construído ainda |
| TRA-R16 | pending | [gap] nada construído ainda |
| TRA-R17 | pending | [gap] nada construído ainda |
| TRA-R18 | pending | [gap] nada construído ainda |
| TRA-R19 | pending | [gap] nada construído ainda |

## O que existe
- Telas: `/` vai para a lista do mês atual; `/lancamentos/AAAA-MM` (lista simples do mês, com a escolha de visão Otto, Luana ou Casal no parâmetro `visao`; sem o parâmetro, 'Casal'); `/lancamentos/nova-despesa` e `/lancamentos/nova-receita` (src/app/, src/components/transaction-form.tsx, src/components/month-list.tsx). [confirmed] (0001-register-transaction)
- Gravação: Server Action `registerTransactionAction` que chama src/server/transactions/register.ts (valida de novo, checa VL-11 e duplicado sob `pg_advisory_xact_lock`, grava o momento do registro). [confirmed] (0001-register-transaction, handoff 28)
- Núcleo comum ao navegador e ao servidor: src/lib/money.ts, src/lib/dates.ts, src/domain/transactions/messages.ts, validate.ts e duplicate.ts. [confirmed] (0001-register-transaction; decisão 0018)
- Banco: tabela de lançamentos (centavos inteiros, receita sem forma de pagamento, momento do registro) em src/db/schema.ts e drizzle/0000_base.sql. [confirmed] (0001-register-transaction; decisões 0016, 0017)
- Visões: src/domain/transactions/person-view.ts (as três visões, leitura de `visao`, visão de volta depois de gravar, endereço com a visão em `viewHref` e `monthListHref`); a consulta do mês filtra pelo responsável no servidor (src/server/transactions/list-month.ts); os formulários e o 'Voltar' levam a visão. [confirmed] (0006-filter-person-view; decisão 0019)
- Testes: 172 Vitest e 96 Playwright em tests/, todos passando em 2026-11-28. [confirmed] (0006-filter-person-view, delivery.md)

## Decisões tomadas
- [0001 · Sem login, o responsável abre vazio e é escolhido entre Otto e Luana](../../../decisions/0001-no-login-manual-responsible.md) (accepted; 0001 e 0002; TRA-R03, TRA-R05)
- [0002 · Sem login, quem cancela é escolhido no formulário de cancelamento](../../../decisions/0002-canceller-chosen-in-cancel-form.md) (accepted; 0002; TRA-R12)
- [0003 · Quem digitou o lançamento não é registrado nesta versão](../../../decisions/0003-typist-not-recorded.md) (accepted; 0001 e 0002; "Fora do escopo")
- [0004 · "Hoje" é a data no horário de Brasília](../../../decisions/0004-today-in-brasilia-time.md) (accepted; 0001 e 0002; RL-03)
- [0005 · Espaços das pontas da descrição e do motivo são tirados e não são gravados](../../../decisions/0005-trim-description-and-reason.md) (accepted; 0001 e 0002; "Descrição sem espaços nas pontas", TRA-R12)
- [0006 · Na checagem de duplicado, a descrição ignora espaços das pontas e maiúsculas](../../../decisions/0006-duplicate-check-ignores-spaces-and-case.md) (accepted; 0001 e 0002; RL-12)
- [0007 · Lista do mês: data mais recente primeiro; na mesma data, o último registrado primeiro](../../../decisions/0007-month-list-order.md) (accepted; 0001 e 0002; TRA-R09)
- [0008 · Ajuste é um lançamento comum no mês atual, com a marca "ajuste"](../../../decisions/0008-adjustment-as-regular-entry.md) (accepted; 0002; TRA-R15)
- [0009 · Nesta versão, recorrentes só com "Repetir do mês anterior"](../../../decisions/0009-recurring-only-repeat-previous-month.md) (accepted; 0002; TRA-R16)
- [0010 · Em "Repetir do mês anterior", dia inexistente vai para o último dia do mês](../../../decisions/0010-missing-day-goes-to-last-day.md) (accepted; 0002; TRA-R16)
- [0011 · Na compra parcelada, só os campos descritivos são editáveis](../../../decisions/0011-installment-purchase-editing.md) (accepted; 0002; TRA-R19)
- [0012 · Na edição, a categoria desativada pode ser mantida](../../../decisions/0012-deactivated-category-kept-on-edit.md) (accepted; 0002; TRA-R11)
- [0013 · A visão por pessoa é o único filtro da lista](../../../decisions/0013-person-view-only-filter.md) (accepted; 0002; TRA-R10)
- [0014 · Cancelados aparecem na lista do mês com a marca "cancelado"](../../../decisions/0014-cancelled-shown-in-list.md) (accepted; 0002; TRA-R09)
- [0015 · Motivo do cancelamento obrigatório, com até 500 caracteres](../../../decisions/0015-cancellation-reason-required.md) (accepted; 0002; TRA-R12)
- [0016 · O momento do registro é um campo único, gravado pelo servidor, usado pelo RL-12 e pela ordem da lista](../../../decisions/0016-registered-at-single-field.md) (accepted; 0001; TRA-R07, TRA-R09)
- [0017 · Esquema base de lançamentos e categorias](../../../decisions/0017-transactions-categories-base-schema.md) (accepted; 0001; TRA-R01, TRA-R02, TRA-R04)
- [0018 · Validação num módulo único, usado no navegador e no servidor, com um catálogo único de mensagens](../../../decisions/0018-shared-validation-module.md) (accepted; 0001; TRA-R05)
- [0019 · A visão escolhida fica no endereço da página, no parâmetro `visao`](../../../decisions/0019-person-view-in-url.md) (accepted; 0006; TRA-R10)
- Mensagem para "quem está cancelando" vazio: "Escolha quem está cancelando.". Decidido na 0003 (triagem, item 3). [confirmed] (resposta do usuário em 2026-11-27 na demanda 0003, item 3)

## Problemas conhecidos
- Resolvido na 0004: as decisões das demandas 0001 e 0002 estão registradas em `bezalel/decisions/` (0001 a 0015), com `status: accepted` desde o OK do usuário no portão em 2026-11-27. A 0002 foi fechada como `done` sem cumprir o princípio 4. [confirmed] (resposta do usuário em 2026-11-27 na demanda 0003, item 1; resposta do usuário em 2026-11-27 na demanda 0004, item 3; work/0002-approve-transactions-prd/request.md, frontmatter; work/0002-approve-transactions-prd/handoffs/03-analyst.md, risco 2)
- Risco: o módulo auth não tem chunks. O responsável padrão (TRA-R03) e quem cancelou (TRA-R12), quando houver login, ainda não têm regra escrita. [confirmed] (prd.md, "Depende de outros módulos"; work/0002-approve-transactions-prd/handoffs/04-analyst.md, risco 3)
- Tipo desconhecido enviado direto ao servidor (ex.: 'transfer') dá erro 500, sem gravar nada; sem mensagem na spec. Aceito pelo usuário em 2026-11-28. [confirmed] (0001-register-transaction, evals/dup-probes-r2.out)
- Sem limite inferior de data: 01/01/0001 é aceita e a lista abre como 'Janeiro de 1'. Aceito pelo usuário nesta demanda em 2026-11-28. [confirmed] (0001-register-transaction, EV-15)
- Sem login, o app não tem controle de acesso; publicar exige o módulo auth. [confirmed] (decisão 0001)
- Pendente da 0006: a decisão 0019 está sem data (`date:` vazio; aceita em 2026-11-28), e as respostas 1 a 3 da spec da 0006 ainda não estão em `bezalel/decisions/` (visão padrão 'Casal'; visão mantida ao registrar, recarregar e trocar de mês; lançamento fora da visão volta em 'Casal' com a linha nova destacada). O usuário decidiu registrá-las numa demanda de conhecimento separada (2026-11-28). Até lá, o princípio 4 fica aberto para a 0006. [confirmed] (0006-filter-person-view, delivery.md, 'Pendências e riscos')
- Risco: `pnpm dev` roda `next dev` sem `--hostname` (package.json:15) e escuta em todas as interfaces; a rede local pode ler os lançamentos sem login. O usuário pediu uma demanda separada para limitar o dev a 127.0.0.1 (2026-11-28). [inferred] (0006-filter-person-view, handoffs/16-security.md)
- Risco de antes da 0006: `pnpm audit` acusa esbuild <=0.24.2 (GHSA-67mh-4wv8-2f99, moderate) via drizzle-kit, dependência de desenvolvimento; o ataque pede o servidor de desenvolvimento do esbuild, que o drizzle-kit não sobe. Sem decisão do usuário. [inferred] (0006-filter-person-view, handoffs/16-security.md)
- O grupo de botões da visão na lista do mês (`role="group"`) não tem nome acessível, porque a spec não tem esse texto. Aceito pelo usuário na 0006 (2026-11-28); fica para uma demanda futura, se o usuário quiser. [confirmed] (0006-filter-person-view, handoffs/12-developer.md)

## Histórico
- 2026-11-27 · módulo criado · estado not-started; prd.md escrito, aguardando aprovação (approved: false).
- 2026-11-27 · 0001-register-transaction · spec v3 aprovada (receita, e despesa em dinheiro, débito ou Pix); nada construído; estado continua not-started.
- 2026-11-27 · 0002-approve-transactions-prd · prd.md aprovado (approved: true, approved_on: 2026-11-27), com TRA-R18 e TRA-R19 novos e a lacuna da mensagem de TRA-R12 aberta; o status.md não foi atualizado nessa demanda.
- 2026-11-27 · 0003-sync-transactions-status · status.md sincronizado com o prd.md (TRA-R01 a TRA-R19, todos pending); mensagem de TRA-R12 definida pelo usuário; spec v1 e prd.md aprovados pelo usuário no portão (approved_on: 2026-11-27).
- 2026-11-27 · 0004-record-transactions-decisions · decisões das demandas 0001 e 0002 registradas em `bezalel/decisions/` (0001 a 0015); "Decisões tomadas" com um link por decisão; spec v2 aprovada pelo usuário no portão e decisões `accepted` (2026-11-27); nada construído; estado continua not-started.
- 2026-11-27 · 0005-close-recurring-gap · lacuna de recorrentes do context.md fechada com a decisão 0009; nada construído; estado continua not-started.
- 2026-11-28 · 0001-register-transaction · construída e avaliada: receita e despesa em dinheiro, débito ou Pix, validações VL-01 a VL-12, aviso de duplicado e lista simples do mês; 210 testes passando, 32 de 32 evals caught; TRA-R02, R04, R06, R07 done; TRA-R01, R03, R05, R09 partial; estado in-progress.
- 2026-11-28 · 0006-filter-person-view · construída e avaliada: escolha de visão Otto, Luana ou Casal na lista do mês, no endereço (`visao`), abrindo em 'Casal' e mantida ao registrar, recarregar e trocar de mês; 268 testes passando, 27 de 27 evals caught; TRA-R10 done; TRA-R09 continua partial; estado in-progress; data da 0019 e respostas 1 a 3 da spec pendentes para uma demanda de conhecimento separada.
