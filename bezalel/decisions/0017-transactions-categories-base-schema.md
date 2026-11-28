---
decision: 0017-transactions-categories-base-schema
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0001-register-transaction
modules: [transactions, categories]
status: accepted
superseded_by:
---

# 0017 · Esquema base de lançamentos e categorias

## Contexto
A 0001 é a primeira demanda com código: cria as primeiras tabelas do banco (PostgreSQL com Drizzle). As próximas demandas (cartão e parcelas na 0002-card-expense-installments, edição, cancelamento, visões por pessoa) vão crescer sobre essas tabelas. [confirmed] (stack.md, "Banco de dados" e "Acesso a dados"; work/0001-register-transaction/spec.md, "No escopo" e "Fora do escopo")

## Decisão
- **Categorias:** uma tabela com código, nome, tipo (receita ou despesa) e se está ativa. O código do manual (REC-SAL, DES-ALI...) é a chave. As 16 categorias padrão entram por migration, todas ativas. Não há tela de cadastro nesta versão.
- **Lançamentos:** uma tabela com tipo (receita ou despesa), valor em centavos como inteiro maior que zero, data do lançamento (só a data, sem hora), descrição já sem os espaços das pontas, código da categoria, responsável, forma de pagamento, observação e o momento do registro (decisão 0016).
- **Forma de pagamento:** um dos valores Dinheiro, Débito ou Pix, e vazia na receita. Cartão de crédito entra só na 0002.
- **Responsável:** um de dois valores fixos, Otto ou Luana, sem tabela de pessoas nem de usuários enquanto não houver login (decisão 0001).
- **Conta:** não há coluna de conta; existe uma única conta do casal.
- O banco também recusa valor menor ou igual a zero, tipo, forma ou responsável fora da lista, e categoria inexistente.

> "[teste da Fase 6, resposta simulada] aprovado. Pode seguir com a construção até o fim." (2026-11-27, 0001-register-transaction, portão do plano v2)

## Alternativas consideradas
- Chave numérica gerada para categorias, com o código como campo à parte: o manual já dá um código estável, e a spec usa o código (AC-01: "categoria DES-ALI").
- Tabela de pessoas para o responsável: só faz sentido com o módulo auth, que não tem chunks; adiada.
- Valor como número decimal: a stack e o princípio 3 exigem centavos inteiros. (stack.md, "Restrições em detalhe"; transactions-001, princípio 3)
- Inteiro de 64 bits para o valor: o teto é 100000000 centavos (VL-04), que cabe num inteiro comum; as somas dos relatórios devem usar inteiro de 64 bits.

## Consequências
- Quando houver login, o responsável pode passar a apontar para uma pessoa; isso será uma nova decisão. (decisions/0001-no-login-manual-responsible.md)
- A 0002 acrescenta "Cartão de crédito" à forma de pagamento e as colunas de cartão e parcelas. (prd.md, TRA-R01 e TRA-R08)
- O cadastro de categorias (RC-01 a RC-06) gera códigos novos para categorias criadas pelo casal; a regra do código fica para essa demanda. (categories-001, RC-01)

## Onde se aplica
- modules/transactions/prd.md, TRA-R01, TRA-R02, TRA-R04 e RL-01, RL-02, RL-04, RL-07
- modules/categories (categories-001, seção 3.2 e RC-04)
- work/0001-register-transaction/plan.md, T-02
