---
name: layered-feature-slice
status: declined
proposed: 2026-11-28
decided_on: 2026-11-28
seen_in: [0001-register-transaction, 0006-filter-person-view]
---

# Skill proposal · layered-feature-slice

## Why
Os dois planos com código montaram as tarefas na mesma ordem. Primeiro vem um módulo TypeScript puro e os testes de unidade dele. Depois a função do servidor e os testes de integração contra o banco de testes. Por fim a tela e os testes de fluxo. developer e qa se alternam a cada camada. Nas duas demandas, os comportamentos que nenhum AC cobre (escolhas do protótipo, respostas ao plano) ganharam ids e uma tabela de cobertura própria. O architect refez essa estrutura do zero cada vez, e o desenvolvedor conferiu cada módulo com um teste descartável fora de `tests/` antes da tarefa do qa. [confirmed] (0001: plan.md, handoffs 19 e 21; 0006: plan.md, handoff 08)

## Evidence
- 0001-register-transaction:
  - T-04 a T-11: módulos puros em `src/lib/` e `src/domain/transactions/`, cada um seguido do seu teste em `tests/unit/`.
  - T-12 a T-15: `src/server/transactions/` e `src/server/categories/`, com os testes em `tests/integration/`.
  - T-16 a T-23: telas e testes de fluxo em `tests/e2e/`.
  - PB-01 a PB-08 e PL-01 têm a tabela "Cobertura dos comportamentos do protótipo e da regra do plano" (`plan.md`).
  - Sondagens descartáveis na área temporária (`handoffs/19-developer.md`, linha 32; `handoffs/21-developer.md`, linha 26).
- 0006-filter-person-view:
  - T-01/T-02: `src/domain/transactions/person-view.ts`, com o teste em `tests/unit/person-view.test.ts`.
  - T-03/T-04: `src/server/transactions/list-month.ts`, com o teste em `tests/integration/queries.test.ts`.
  - T-05 a T-07: tela e `tests/e2e/person-view.spec.ts`.
  - T-08: regressão.
  - P1 a P5 e R1 a R3 têm a tabela "Cobertura das respostas do plano" (`plan.md`).
  - Teste descartável no scratchpad (`handoffs/08-developer.md`, linha 25).
  - O plano cita a decisão 0018 como o padrão a seguir (`plan.md`, "Abordagem").

## Who uses it
- architect: ao escrever as tarefas de `plan.md` de uma demanda feature ou change com código.
- developer e qa: ao pegar uma tarefa de uma camada, para saber onde fica o arquivo e o teste.

## Overlaps
- Decisão 0018 (`bezalel/decisions/0018-shared-validation-module.md`): fixa o módulo comum e a Server Action que chama uma função do servidor. A skill segue essa decisão e não a reescreve.
- bezalel-core: nenhuma. O core define o plano, mas não a ordem das camadas deste projeto.

<!-- SKILL.md starts below this line -->
---
name: layered-feature-slice
description: The order in which this project splits a feature into plan tasks and files: pure module with unit tests, then server function with integration tests, then screen with Playwright flows, with ids for behaviours no AC covers. Load when the architect writes plan.md for a demand that changes code, or when the developer or qa starts a task in one of these layers.
---

# Layered feature slice

## Plan tasks, in this order
1. **Pure module (developer).** Put rules with no screen and no database in `src/domain/<module>/` (business rules, texts, view logic) or `src/lib/` (money, dates). They are shared by the browser and the server (decision 0018). Examples: src/domain/transactions/validate.ts, src/domain/transactions/person-view.ts.
2. **Unit tests (qa).** One file per module in `tests/unit/<name>.test.ts`. Use the exact examples from the ACs, and test the limits on both sides. Examples: tests/unit/duplicate.test.ts, tests/unit/person-view.test.ts.
3. **Server function (developer).** Put it in `src/server/<module>/<verb-noun>.ts`. It validates again with the shared module, reads and writes through Drizzle, and takes "now" as a parameter. A Server Action only forwards to it (src/app/lancamentos/actions.ts → src/server/transactions/register.ts).
4. **Integration tests (qa).** Write them in `tests/integration/`, against the Docker test database, with the spec's data. Add cases to the existing file when the query already has one (tests/integration/queries.test.ts).
5. **Screen (developer).** The page is in `src/app/...` and the component in `src/components/`. Use only the shadcn/ui components in src/components/ui. Copy every text from the spec's "Mensagens e textos" into the module's catalog (src/domain/transactions/messages.ts). Never type a text inline.
6. **Flows (qa).** Write them in `tests/e2e/<feature>.spec.ts`, using the helpers in tests/e2e/helpers.ts: one test per AC, with the AC id in the test name. Load the `e2e-isolated-runs` skill if it has been approved.
7. **Regression (qa).** When a new rule contradicts an old test, replace only that check and cite the new demand. Never delete the other checks (0006, T-08).

## Behaviours without an AC
8. An approved prototype choice or a user answer to the plan that no AC covers gets its own id: `PB-NN` for prototype behaviours and `PL-NN` for plan rules (0001), or `P1..Pn` and `R1..Rn` (0006). Give each id a task that builds it and a task that tests it.
9. Add a coverage table for those ids next to the AC coverage table, with the columns "Construído em" and "Testado em" (see bezalel/work/0001-register-transaction/plan.md and bezalel/work/0006-filter-person-view/plan.md).

## While building
10. Each developer task is "done" when `pnpm typecheck` passes and the qa task's tests pass. Before handing off, the developer may check the behaviour with a throwaway test in the scratchpad. Never save it in `tests/`, and say in the handoff that it is not an acceptance test.
11. Add no library, table or migration unless the plan names it. Say so in "Abordagem" when there is none (0006, plan.md).
<!-- SKILL.md ends above this line -->
