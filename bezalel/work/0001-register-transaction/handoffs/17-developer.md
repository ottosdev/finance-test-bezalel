---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-10]
tasks_open: []
verdict: approved
---

# Handoff 17 · desenvolvedor → orquestrador

## O que foi feito
- Regra de duplicado: [src/domain/transactions/duplicate.ts](../../../../src/domain/transactions/duplicate.ts) (T-10; AC-27, AC-29, AC-32). Módulo puro, sem tela nem banco. [confirmed] (spec.md, RL-12; decisões 0006 e 0016)
  - `isDuplicate(tentativa, existente)`: mesmo valor em centavos, data, responsável e descrição comparada sem espaços nas pontas e sem maiúsculas (`duplicateDescriptionKey`), com diferença menor que 2 minutos entre os momentos de registro (`isWithinDuplicateWindow`, `DUPLICATE_WINDOW_MS`). Exatamente 2:00 não é duplicado.
  - `findDuplicate(tentativa, lista)`: o primeiro existente duplicado ou `null`.
  - `duplicateWindowStart(agora)`: início da janela, para T-12 buscar no banco só os candidatos recentes.
  - O momento da tentativa entra como parâmetro (proposta 0016), sem relógio dentro do módulo.

## Arquivos alterados
- `src/domain/transactions/duplicate.ts` (new, T-10)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| sondagem com config própria na área temporária (não é teste, apagada) | 1:59 sim; 2:00 e 2:01 não; Luana não; "padaria " e "  PADARIA" sim; "Padaria Central" não | exemplos de AC-27, AC-29, AC-32 para T-11 |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` e `TZ=UTC pnpm test` | passou 83 / falhou 0 em cada | nada quebrou |
| `pnpm test:e2e` (next build + next start na 3100) | passou 1 / falhou 0 | build de produção ok |

Não há script de lint. O `next dev` do usuário não foi parado nem tocado. Nada mudou em `bezalel/` fora deste handoff.

## Riscos
- O RL-12 não inclui o tipo nem a categoria na comparação; o módulo segue a spec e não os compara. Uma receita e uma despesa com os mesmos valor, data, descrição e responsável contam como duplicado. [inferred] (de RL-12, spec.md)
- A diferença de tempo é em valor absoluto; maiúsculas usam `toLowerCase()`, e acentos continuam contando ("Padaria" ≠ "Pádaria"). [inferred] (de decisão 0006, que só fala de espaços e maiúsculas)

## Veredito
- approved: T-10 pronto, função exportada para T-11 e T-12, suíte inteira verde.
