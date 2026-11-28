---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-06]
tasks_open: []
verdict: approved
---

# Handoff 13 · desenvolvedor → orquestrador

## O que foi feito
- T-06: [src/lib/dates.ts](../../../../src/lib/dates.ts) (AC-04, AC-13 a AC-16, AC-30, AC-34; PB-01, PB-07). A data é a string "AAAA-MM-DD", como a coluna `date` do esquema (modo string). As contas são feitas em UTC sobre o dia do calendário, sem depender do fuso do processo (decisão 0004).
  - `todayInBrasilia(instante)`: "hoje" em America/Sao_Paulo, via `Intl.DateTimeFormat` com fuso fixo.
  - `parseDateBr`: dd/mm/aaaa → "AAAA-MM-DD"; vazio → `VL-05`; outro formato ou dia inexistente → `VL-06`.
  - `maxAllowedDate` (hoje + 30), `checkFutureLimit` (→ `VL-07` ou null; passado sem limite), `addDays`, `formatDateBr`.
  - `monthRange` (primeiro e último dia), `monthOf`, `monthKey` / `parseMonthKey` ("AAAA-MM" das rotas de T-17), `monthNamePt` ("novembro") e `monthTitlePt` ("Novembro de 2026", PB-08).
- O módulo devolve só o id do erro; os textos ficam no catálogo de T-08 (decisão 0018).

## Arquivos alterados
- `src/lib/dates.ts` (new, T-06)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| sondagem do módulo (script na área temporária, não é teste), com `TZ` em UTC, Asia/Tokyo e America/Los_Angeles | iguais nos três: 28/11/2026 02:30 UTC → 2026-11-27; 27/12 aceita, 28/12 → VL-07; 31/02/2026 → VL-06; vazio → VL-05; 15/03/2010 aceita; novembro de 2026 = 01 a 30; março de 2010 = 01 a 31; 29/02/2024 aceita e 29/02/2026 não | T-06, exemplos de T-07 |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` | passou 35 / falhou 0 | T-03, T-05 e smoke continuam verdes |
| `pnpm test:e2e` (next build + next start na 3100) | passou 1 / falhou 0 | nada quebrou; o build de produção passou |

Não há script de lint no `package.json`. O `next dev` do usuário não foi parado nem tocado. Nada mudou em `bezalel/` fora deste handoff.

## Riscos
- Ano 0000 dá VL-06, porque não existe no calendário; anos de 0001 a 9999 são aceitos. A spec não diz nada sobre anos extremos. [inferred] (de VL-06, "Data inválida.")
- Data com espaço nas pontas ou sem zeros à esquerda ("1/1/2026") dá VL-06, porque o PB-07 diz dd/mm/aaaa. [inferred] (do PB-07)
- Os nomes dos meses estão escritos no módulo, não vêm do `Intl`, para não variar com a versão do ICU do navegador. [inferred]

## Veredito
- approved: T-06 pronto, funções exportadas para T-07, sondagem igual em três fusos e suíte inteira verde.
