---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-14]
tasks_open: []
verdict: approved
---

# Handoff 21 · desenvolvedor → orquestrador

## O que foi feito
- Categorias ativas de um tipo: [src/server/categories/list-active-by-type.ts](../../../../src/server/categories/list-active-by-type.ts) (T-14; AC-07). `listActiveCategoriesByType(tipo)` devolve `{code, name}[]`, só as ativas do tipo, pela coluna `position` (ordem da tabela 3.2). [confirmed] (plan.md, T-14; request.md, "Mensagens posteriores", resposta ao handoff 09, item 1)
- Lançamentos de um mês: [src/server/transactions/list-month.ts](../../../../src/server/transactions/list-month.ts) (T-14; AC-33, AC-34, AC-35). `listMonthTransactions({year, month})` devolve os lançamentos com data entre o primeiro e o último dia do mês (`monthRange`), com o nome da categoria (`categoryName`), para a coluna Categoria do AC-33. Ordem: data mais recente, depois momento do registro mais recente. [confirmed] (decisões 0007 e 0016)

## Arquivos alterados
- `src/server/categories/list-active-by-type.ts` (new, T-14)
- `src/server/transactions/list-month.ts` (new, T-14)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| sondagem com config própria na área temporária (não é teste, apagada) contra o banco de testes | despesa: as 12 do AC-07 na ordem; receita: as 4; mês vazio: lista vazia; novembro de 2026: 30/11, Mercado da semana, Farmácia, Padaria, Salário de novembro, sem "Salário de outubro" nem 01/12; março de 2010 só com a receita de 15/03/2010 | comportamento para T-15 (AC-07, AC-33 a AC-35, PB-02) |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test`, `TZ=UTC` e `TZ=Asia/Tokyo pnpm test` | passou 125 / falhou 0 em cada | nada quebrou |
| `pnpm test:e2e` (next build + next start na 3100) | passou 1 / falhou 0 | build de produção ok |

Não há script de lint. O `next dev` do usuário não foi parado nem tocado. Nada mudou em `bezalel/` fora deste handoff.

## Riscos
- Com data e momento do registro iguais, o desempate é pelo id mais alto (o último gravado). A spec não trata esse caso; só torna a ordem estável. [inferred] (de decisão 0007, "o último registrado primeiro")
- As consultas ainda não são usadas por nenhuma tela; o build só as compila a partir de T-17 e T-18. [inferred] (do build de T-01)

## Veredito
- approved: T-14 pronto, as duas consultas estão prontas para T-15 e a suíte inteira está verde.
