---
demand: 0006-filter-person-view
from: security
to: orchestrator
mode:
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: approved
---

# Handoff 16 · security → orquestrador

## O que foi feito
- Escopo: os 11 arquivos de "Arquivos alterados" dos handoffs 08, 10 e 12 (developer) e 09, 11 e 13 (qa). Os valores ruins de `visao` já foram atacados no handoff 15 (EV-01 a EV-18) e não foram repetidos.
- Segredos: nenhum nos arquivos da demanda. `.env` está no .gitignore (linha 19); `.env.example` (linhas 3 e 4) só aponta para o Postgres local em 127.0.0.1, sem senha, e já existia antes da demanda. [confirmed]
- Pacotes: a demanda não adicionou nenhum (nenhum handoff cita package.json). `pnpm audit`: 1 moderate, de antes da demanda (ver Riscos). [confirmed]
- Injeção: o filtro usa `eq(transactions.responsible, only)` do Drizzle, com parâmetro (src/server/transactions/list-month.ts:33), e `only` só pode ser `otto` ou `luana` (src/domain/transactions/person-view.ts:37-39). Os `sql` de tests/integration/queries.test.ts:37-42 são templates com parâmetros do postgres.js. Sem `dangerouslySetInnerHTML`, `innerHTML`, `eval` ou chamadas de shell. [confirmed]
- Validação no servidor: `visao` é lida e normalizada no servidor (src/app/lancamentos/[mes]/page.tsx:22; nova-despesa/page.tsx:13; nova-receita/page.tsx:13). A demanda não criou regra de gravação: a action src/app/lancamentos/actions.ts não recebe a visão, e o mês da volta vem da resposta do servidor (src/components/transaction-form.tsx:119-120). [confirmed]
- Acesso: sem login, aceito pela decisão 0001; a visão é só um filtro de leitura, não um controle de acesso, como manda a decisão 0019. A demanda não abre porta nem endereço novo; o e2e roda em 127.0.0.1 (playwright.config.ts:20). [confirmed]
- Dados: o endereço leva só `visao` (otto/luana) e `registrado` (id numérico), sem valores nem descrições (person-view.ts:67-79). Nada em cookie, localStorage ou console. [confirmed]
- Erros: mês inválido cai em `notFound()` ([mes]/page.tsx:19); a demanda não mostra erro novo na tela. [confirmed]

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| grep de segredos nos 11 arquivos | 0 ocorrências | sem segredo |
| grep de `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `exec`, `sql.raw` | só os `sql` com parâmetros do teste | sem injeção |
| grep de `localStorage`, `sessionStorage`, `document.cookie`, `console.*` | 0 ocorrências | sem dado no cliente nem em log |
| `git check-ignore -v .env .env.example` | `.env` ignorado; `.env.example` liberado | regra de env |
| `pnpm audit` | 1 moderate (esbuild via drizzle-kit) | de antes da demanda |

## Falhas
- Nenhuma.

## Riscos e pedidos fora da pasta da demanda
- `pnpm audit`: esbuild <=0.24.2 (GHSA-67mh-4wv8-2f99) via drizzle-kit, dependência de desenvolvimento da 0001. O ataque pede o servidor de desenvolvimento do esbuild, que o drizzle-kit não sobe. [inferred] (caminho do audit)
- `pnpm dev` roda `next dev` sem `--hostname` (package.json:15); o Next escuta em todas as interfaces por padrão, então a rede local pode ler os lançamentos sem login. É da 0001; stack.md limita a publicação, não a rede local. [inferred] (package.json:15; padrão do Next)

## Verdict
- approved: nenhuma falha nesta demanda; os dois riscos são de antes dela.
