---
updated: 2026-11-28
---

# Stack

## Camadas

| Camada | Escolha | Por quê | Evidência |
|---|---|---|---|
| Linguagem e framework | TypeScript + Next.js (App Router) | Uma linguagem tipada para interface e servidor, num único projeto, sem backend separado; tipos reduzem erros com valores monetários. | [confirmed] (user approved in init; sugestão no init; usuário respondeu "for me it's ok") |
| Interface | Tailwind CSS + shadcn/ui; componentes do shadcn/ui em src/components/ui, com `cn` 0.5.2, `radix-ui` 1.8.1, `class-variance-authority` 0.7.1 e `lucide-react` 1.81.0, versões fixas | Formulários, tabelas e diálogos prontos, fáceis de levar a um visual minimalista preto e laranja. | [confirmed] (user approved in init; sugestão no init; alinhada à direção de layout) |
| Gráficos | Recharts | Gráficos simples de gastos por categoria e por mês. | [confirmed] (user approved in init; sugestão no init) |
| Banco de dados | PostgreSQL. Desenvolvimento e testes: PostgreSQL 17 local no Docker (docker-compose.yml: `db`/finance_dev na 127.0.0.1:55432; `db-test`/finance_test na 127.0.0.1:55433, em memória, limpo antes de cada rodada). Neon só quando publicar. | Dados relacionais (lançamentos, categorias, cartões, faturas, parcelas); plano gratuito suficiente para um casal. | [confirmed] (user approved in init; sugestão no init; resposta do usuário, 2026-11-27, respostas ao plano v1, item 2; docker-compose.yml) |
| Acesso a dados | Drizzle ORM; driver `postgres` (postgres.js 4.1.1), a revisar quando usar o Neon | Consultas tipadas e migrations em SQL, com pouca abstração. | [confirmed] (user approved in init; sugestão no init; resposta do usuário, 2026-11-27, resposta ao handoff 09, item 2; package.json) |
| Autenticação | Better Auth, uma única conta compartilhada | Os dados financeiros ficam numa URL pública, então exigem login, mesmo com uma conta só. | [confirmed] (user approved in init; sugestão no init; ajustada para uma conta compartilhada pelo casal) |
| Hospedagem | Vercel | Deploy de Next.js sem configuração; Neon se conecta pelo Marketplace. | [confirmed] (user approved in init; sugestão no init) |
| Testes | Vitest (unidades) + Playwright (fluxos) | Testes rápidos das contas de dinheiro e parcelas, e dos fluxos reais nas telas. | [confirmed] (user approved in init; sugestão no init) |

## Comandos

- Instalar: `pnpm install` (pnpm 11.22.0, Node 22 ou mais; `pnpm-workspace.yaml` libera o build do esbuild) [confirmed] (package.json)
- Banco: `pnpm db:up` (Docker) e `pnpm db:down`; migrar: `pnpm db:migrate` (lê `DATABASE_URL` do `.env`, copiado de `.env.example`) [confirmed] (package.json)
- Rodar: `pnpm dev`, ou `pnpm build` e `pnpm start` [confirmed] (package.json)
- Testar: `pnpm test` (Vitest contra o banco de testes); `pnpm test:e2e` (Playwright: next build em `.next-e2e` + next start na 3100, nunca `next dev`; antes, uma vez, `pnpm test:e2e:install`); `pnpm typecheck`. Sem lint. [confirmed] (package.json)

## Restrições em detalhe

- Aplicação web: o usuário quer usar apenas pelo navegador. [confirmed] (resposta do usuário no init)
- Valores monetários guardados como inteiros em centavos, nunca como ponto flutuante: evita erros de arredondamento em somas e parcelas. [confirmed] (user approved in init; sugestão no init)
- `agentRules: false` no next.config.ts: o Next 16 não escreve AGENTS.md na raiz, porque as instruções do projeto ficam em bezalel/. [confirmed] (resposta do usuário, 2026-11-27, resposta ao handoff 09, item 3)
- O `next dev` do usuário é dele: testes e agentes usam build próprio (`NEXT_DIST_DIR=.next-e2e`) e porta própria, e nunca o param. [confirmed] (resposta do usuário, 2026-11-27, resposta ao handoff 10, item 4)
- Sem publicação até existir login: Vercel e Neon só depois do módulo auth. [confirmed] (respostas ao plano v1, item 4; decisão 0001)

## Skills candidatas

- Cálculo de parcelas de cartão: dividir uma compra em N parcelas em centavos e distribuir nas faturas certas pelo dia de fechamento.
- Padrão de schema Drizzle + migration para cada nova entidade.
- Componentes shadcn/ui com o tema preto e laranja.
