---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: fix
created: 2026-11-28
updated: 2026-11-28
tasks_done: [T-12]
tasks_open: []
verdict: approved
---

# Handoff 28 · desenvolvedor → orquestrador

## O que foi feito
- EV-32 (causa code; AC-27, RL-12): em [register.ts](../../../../src/server/transactions/register.ts), a procura do duplicado e a gravação agora rodam numa só transação do banco, que antes pega `pg_advisory_xact_lock` pela chave do RL-12: valor, data, responsável e descrição sem espaços nas pontas e em minúsculas (decisão 0006). Dois envios iguais ao mesmo tempo passam um depois do outro: o segundo vê o primeiro gravado e recebe a pergunta, sem gravar. A trava sai no commit ou no rollback. Com a confirmação ("Registrar mesmo assim"), a gravação também passa pela trava, sem procurar duplicado (AC-28 sem mudança). [confirmed] (sondagem abaixo)
- Sem mudança de regra, mensagem, esquema ou migration. A VL-11 continua fora da transação, como antes.

## O que não foi feito
- O teste de aceitação de envios paralelos fica para o qa (T-13), como pedido.

## Arquivos alterados
- `src/server/transactions/register.ts` (changed, T-12, fix EV-32)

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` e `TZ=Asia/Tokyo pnpm vitest run` | passou 133 / falhou 0 em cada | nada quebrou |
| `pnpm test:e2e` (next build em `.next-e2e` + next start na 3100) | passou 73 / falhou 0 | build ok; nada quebrou |
| sondagem Vitest na área temporária (fora do repositório), chamando a função direto no banco de testes: 2 e 5 envios iguais em paralelo, 10 vezes cada, alternando "Padaria" e "  PADARIA"; 2 confirmados em paralelo | passou 21 / falhou 0; sem a trava, falhou 20 / 21 | EV-32 corrigido: 1 gravado e n-1 perguntas; confirmados gravam os dois |

Não há script de lint. O `next dev` do usuário não foi tocado. Nada mudou em `bezalel/` fora deste handoff.

## Riscos
- Duas chaves diferentes podem cair no mesmo hash da trava; o efeito é só esperar a outra gravação, nunca uma pergunta errada. [inferred] (a procura do duplicado continua comparando os campos)
- A trava é do PostgreSQL; no Neon com pooler em modo transação ela continua valendo, porque é por transação. [inferred] (`pg_advisory_xact_lock` é liberada no fim da transação)

## Veredito
- approved: EV-32 corrigido no código e provado pela sondagem; suíte, typecheck e build verdes. Falta o qa acrescentar o teste paralelo ao T-13 e o avaliador repetir a rodada 2.
