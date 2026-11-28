---
demand: 0006-filter-person-view
from: developer
to: orchestrator
mode: build
created: 2026-11-28
updated: 2026-11-28
tasks_done: [T-05, T-06]
tasks_open: []
verdict: approved
---

# Handoff 12 · desenvolvedor → orquestrador

## O que foi feito
- T-05: [src/app/lancamentos/[mes]/page.tsx](../../../../src/app/lancamentos/[mes]/page.tsx) lê `visao` com `parsePersonView` (sem valor ou valor desconhecido: "Casal", sem mensagem; R2) e chama a consulta da T-03 com a visão. [src/components/month-list.tsx](../../../../src/components/month-list.tsx) mostra o controle segmentado do protótipo ("Otto", "Luana", "Casal", de `PERSON_VIEWS`; botões com `aria-pressed`, a visão atual em laranja), abaixo do título e dos botões, acima da tabela, à esquerda, sem rótulo (P1 a P4). Trocar de visão faz `router.replace` para o endereço da T-01, sem `registrado`: a mensagem e o destaque somem (P5) e não se cria passo no histórico (R3). "Nova despesa" e "Nova receita" levam `?visao=` (nada em "Casal"). `endSuccess` mantém a visão no endereço. Comentário do topo atualizado. Colunas, valores e cabeçalho vazio sem texto não mudaram (AC-04, AC-08). (AC-04, AC-06, AC-07, AC-08, AC-09, AC-13, AC-14)
- T-06: as páginas [nova-despesa](../../../../src/app/lancamentos/nova-despesa/page.tsx) e [nova-receita](../../../../src/app/lancamentos/nova-receita/page.tsx) leem `visao` e o mês atual em Brasília, como `/` faz (decisão 0004), e passam os dois para o [formulário](../../../../src/components/transaction-form.tsx). Depois de gravar: `monthListHref(mês gravado, viewAfterRegister(visão, responsável), id)`. "Voltar": `monthListHref(mês atual, visão)` (R1). Os campos não mudaram; src/app/page.tsx não mudou. (AC-10, AC-11, AC-12, AC-13, AC-15)

## O que não foi feito
- A segunda parte do "Pronto quando" das duas tarefas ("os testes da T-07 passam") é do qa. Conferi com um script descartável no scratchpad (Playwright, porta 3101 própria, banco de testes): `?visao=joao` marca "Casal"; clicar em "Otto" leva a `?visao=otto` e marca "Otto"; o "voltar" do navegador não passa por "Casal" da mesma lista; "Nova despesa" aponta para `?visao=otto`; o "Voltar" do formulário aberto em "Luana" aponta para `/lancamentos/2026-11?visao=luana`. Não é teste de aceite, e não foi gravado em tests/.

## Arquivos alterados
- `src/app/lancamentos/[mes]/page.tsx` (changed, T-05)
- `src/components/month-list.tsx` (changed, T-05)
- `src/app/lancamentos/nova-despesa/page.tsx` (changed, T-06)
- `src/app/lancamentos/nova-receita/page.tsx` (changed, T-06)
- `src/components/transaction-form.tsx` (changed, T-06)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm typecheck` | sem erros | T-05 e T-06 compilam |
| `pnpm test` | 167 passaram, 0 falharam | nada quebrou (T-02 e T-04 verdes) |
| `NEXT_DIST_DIR=.next-e2e pnpm build` | ok | nada quebrou |
| `pnpm test:e2e` | 72 passaram, 1 falhou | a falha é "AC-33 the list offers no Otto/Luana/Casal views and no filters" (tests/e2e/month-list.spec.ts, linha 86), prevista no plano ("Riscos"); a T-08 é quem troca esse teste |
| script descartável (scratchpad) | 5 checagens ok | R1, R2, R3, visão nos links |
- Sem lint (stack.md, "Comandos").

## Riscos
- Até a T-08, `pnpm test:e2e` tem 1 falha, a prevista. [confirmed] (plan.md, "Riscos")
- O controle não tem nome acessível (`role="group"` sem `aria-label`): a spec não tem esse texto (P4, sem rótulo). [inferred] (spec.md, "Mensagens e textos")

## Verdict
- approved: T-05 e T-06 feitas; typecheck, test e build verdes; a única falha de e2e é a do teste da 0001 que o plano manda trocar na T-08.
