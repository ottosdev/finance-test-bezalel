---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-08]
tasks_open: []
verdict: approved
---

# Handoff 15 · desenvolvedor → orquestrador

## O que foi feito
- Catálogo de mensagens: [src/domain/transactions/messages.ts](../../../../src/domain/transactions/messages.ts) (T-08). `MESSAGES` com os 17 textos de "Mensagens e textos": sucesso despesa e receita, RL-12, VL-01 a VL-12, `RESPONSIBLE-EMPTY` e `NOTE-TOO-LONG`; `message(id)` devolve o texto. [confirmed] (spec.md, "Mensagens e textos"; decisão 0018)
- Validação comum: [src/domain/transactions/validate.ts](../../../../src/domain/transactions/validate.ts) (T-08; AC-08, AC-09, AC-11 a AC-15, AC-17 a AC-19, AC-21, AC-23 a AC-26, AC-31). `validateTransaction(input, today)` devolve `{ ok: true, value }` (centavos, data ISO, descrição sem espaços nas pontas, forma `null` na receita) ou `{ ok: false, errors }`, um `{ id, message }` por campo, todos de uma vez. Usa `parseMoney` e `parseDateBr`/`checkFutureLimit`. A VL-11 e o duplicado ficam para T-12 (decisão 0018).
- Também exporta `normalizeDescription`, os limites e os tipos e valores de tipo, forma e responsável, iguais aos enums do esquema, sem importar o esquema, para não levar o banco ao navegador.

## Arquivos alterados
- `src/domain/transactions/messages.ts` (new, T-08)
- `src/domain/transactions/validate.ts` (new, T-08)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| sondagem com config própria na área temporária (não é teste) | cada exemplo dos ACs de T-08 dá o texto exato; AC-25 dá as 4 mensagens; AC-26 as 2; AC-31 como na spec | T-08, exemplos de T-09 |
| comparação de cada texto do catálogo com a tabela da spec | 17 de 17 iguais | textos literais |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` e `TZ=UTC pnpm test` | passou 51 / falhou 0 em cada | nada quebrou |
| `pnpm test:e2e` (next build + next start na 3100) | passou 1 / falhou 0 | build de produção ok |

Não há script de lint. O `next dev` do usuário não foi parado nem tocado. Nada mudou em `bezalel/` fora deste handoff.

## Riscos
- Um responsável fora de Otto/Luana e uma forma fora de Dinheiro/Débito/Pix contam como vazios e mostram "Escolha o responsável." e a VL-12. A spec não tem texto para valor desconhecido. [inferred] (de AC-05, AC-06, AC-23)
- Os limites de 3, 120 e 500 contam caracteres (code points); `trim()` tira qualquer espaço em branco das pontas, também tabulação e quebra de linha. [inferred] (de decisão 0005)
- A observação é gravada como foi digitada, sem tirar espaços. [inferred] (a decisão 0005 só fala da descrição e do motivo)
- O tipo do lançamento entra já tipado; um tipo inválido vindo do servidor fica para T-12.

## Veredito
- approved: T-08 pronto, funções exportadas para T-09, textos iguais à spec, suíte inteira verde.
