---
module: categories
name: Categorias
state: in-progress
updated: 2026-11-28
---

# Categorias: status

## Requisitos
Sem PRD ainda.

## O que existe
- Tabela de categorias com as 16 categorias padrão da tabela 3.2 (código do manual como chave, nome, tipo, `position` na ordem da tabela, todas ativas), por migration (drizzle/0000_base.sql, drizzle/0001_seed_categories.sql); consulta das ativas por tipo (src/server/categories/list-active-by-type.ts); sem tela de cadastro. [confirmed] (0001-register-transaction; tests/integration/schema.test.ts, tests/integration/queries.test.ts; AC-07)

## Decisões tomadas
- [0017 · Esquema base de lançamentos e categorias](../../../decisions/0017-transactions-categories-base-schema.md) (accepted; 0001)

## Problemas conhecidos
- Nenhum.

## Histórico
- 2026-11-28 · 0001-register-transaction · status criado; 16 categorias padrão carregadas e usadas no registro; cadastro (RC-01 a RC-06) fora; estado in-progress.
