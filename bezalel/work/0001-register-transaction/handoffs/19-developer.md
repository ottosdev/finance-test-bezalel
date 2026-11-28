---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-12]
tasks_open: []
verdict: approved
---

# Handoff 19 · desenvolvedor → orquestrador

## O que foi feito
- Função de registro: [src/server/transactions/register.ts](../../../../src/server/transactions/register.ts) (T-12). `registerTransaction(pedido, agora)`. [confirmed] (plan.md, T-12; decisões 0016 e 0018)
  - Roda `validateTransaction` com o "hoje" de Brasília calculado de `agora` (RL-03, decisão 0004).
  - Checa a VL-11 no banco e junta o erro com os outros, tudo de uma vez (seção 6.3).
  - Receita fica sem forma de pagamento (RL-04).
  - Sem `confirmDuplicate: true`, busca candidatos na janela de 2 minutos e chama `findDuplicate`. Se acha um, devolve a pergunta do RL-12 e não grava.
  - Grava a descrição sem os espaços das pontas e `registeredAt = agora`.
  - Devolve `{status: "invalid", errors}`, `{status: "duplicate", message}` ou `{status: "saved", transaction, month: "AAAA-MM", message}`.
- Server Action: [src/app/lancamentos/actions.ts](../../../../src/app/lancamentos/actions.ts). `registerTransactionAction(pedido)` só repassa com `new Date()` (relógio do servidor).

## Arquivos alterados
- `src/server/transactions/register.ts` (new, T-12)
- `src/app/lancamentos/actions.ts` (new, T-12)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| sondagem com config própria na área temporária (não é teste, apagada) contra o banco de testes | 10:00 gravada, mês "2026-11"; 10:01:59 com "  PADARIA" deu a pergunta; com confirmação gravou; Luana gravou direto; receita + DES-ALI deu VL-11; "0,00" + "ab" deu as duas mensagens; receita 15/03/2010 com " Padaria " gravou "Padaria", sem forma, mês "2010-03"; 28/12/2026 às 28/11 02:30 UTC deu VL-07; "1234.56" deu VL-01 | comportamento para T-13 |
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test`, `TZ=UTC` e `TZ=Asia/Tokyo pnpm test` | passou 90 / falhou 0 em cada | nada quebrou |
| `pnpm test:e2e` (next build + next start na 3100) | passou 1 / falhou 0 | build de produção ok |

Não há script de lint. O `next dev` do usuário não foi parado nem tocado. Nada mudou em `bezalel/` fora deste handoff.

## Riscos
- Um tipo diferente de receita ou despesa lança um erro, sem mensagem. O tipo vem da tela e não é digitado pelo usuário, e a spec não tem texto para isso. [inferred] (de spec.md, "Mensagens e textos")
- Uma categoria inexistente ou inativa enviada direto ao servidor também recebe a VL-11. [inferred] (de RL-07 e RC-04)
- A Server Action ainda não é importada por nenhuma tela, então o build ainda não a compila. Só o typecheck a cobre até T-18. [inferred] (do build de T-01)

## Veredito
- approved: T-12 pronto, a função está pronta para T-13 e a suíte inteira está verde.
