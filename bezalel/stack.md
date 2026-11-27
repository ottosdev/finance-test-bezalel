---
updated: 2026-11-27
---

# Stack

## Camadas

| Camada | Escolha | Por quê | Evidência |
|---|---|---|---|
| Linguagem e framework | TypeScript + Next.js (App Router) | Uma linguagem tipada para interface e servidor, num único projeto, sem backend separado; tipos reduzem erros com valores monetários. | [confirmed] (user approved in init; sugestão no init; usuário respondeu "for me it's ok") |
| Interface | Tailwind CSS + shadcn/ui | Formulários, tabelas e diálogos prontos, fáceis de levar a um visual minimalista preto e laranja. | [confirmed] (user approved in init; sugestão no init; alinhada à direção de layout) |
| Gráficos | Recharts | Gráficos simples de gastos por categoria e por mês. | [confirmed] (user approved in init; sugestão no init) |
| Banco de dados | PostgreSQL (Neon) | Dados relacionais (lançamentos, categorias, cartões, faturas, parcelas); plano gratuito suficiente para um casal. | [confirmed] (user approved in init; sugestão no init) |
| Acesso a dados | Drizzle ORM | Consultas tipadas e migrations em SQL, com pouca abstração. | [confirmed] (user approved in init; sugestão no init) |
| Autenticação | Better Auth, uma única conta compartilhada | Os dados financeiros ficam numa URL pública, então exigem login, mesmo com uma conta só. | [confirmed] (user approved in init; sugestão no init; ajustada para uma conta compartilhada pelo casal) |
| Hospedagem | Vercel | Deploy de Next.js sem configuração; Neon se conecta pelo Marketplace. | [confirmed] (user approved in init; sugestão no init) |
| Testes | Vitest (unidades) + Playwright (fluxos) | Testes rápidos das contas de dinheiro e parcelas, e dos fluxos reais nas telas. | [confirmed] (user approved in init; sugestão no init) |

## Comandos

- Instalar: [gap] (ainda não há código)
- Rodar: [gap] (ainda não há código)
- Testar: [gap] (ainda não há código)

## Restrições em detalhe

- Aplicação web: o usuário quer usar apenas pelo navegador. [confirmed] (resposta do usuário no init)
- Valores monetários guardados como inteiros em centavos, nunca como ponto flutuante: evita erros de arredondamento em somas e parcelas. [confirmed] (user approved in init; sugestão no init)

## Skills candidatas

- Cálculo de parcelas de cartão: dividir uma compra em N parcelas em centavos e distribuir nas faturas certas pelo dia de fechamento.
- Padrão de schema Drizzle + migration para cada nova entidade.
- Componentes shadcn/ui com o tema preto e laranja.
