---
decision: 0016-registered-at-single-field
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0001-register-transaction
modules: [transactions]
status: accepted
superseded_by:
---

# 0016 · O momento do registro é um campo único, gravado pelo servidor, usado pelo RL-12 e pela ordem da lista

## Contexto
O RL-12 compara lançamentos "registrados com menos de 2 minutos de diferença", e a decisão 0007 ordena a lista do mês, na mesma data, pelo "último registrado primeiro". As duas regras precisam do momento do registro, e a 0007 já diz que "o plano deve usar o mesmo campo". O plano da 0001 precisa dizer qual campo é esse e quem define o seu valor. [confirmed] (decisions/0007-month-list-order.md, "Consequências"; work/0001-register-transaction/handoffs/04-analyst.md, "Riscos"; work/0001-register-transaction/spec.md, AC-27, AC-29 e AC-35)

## Decisão
Cada lançamento guarda um único campo com o momento do registro (data e hora, com fuso), preenchido pelo servidor com o relógio do servidor no instante da gravação, nunca pelo navegador. A checagem de duplicado (RL-12) compara esse campo com o instante da nova tentativa: é duplicado só com diferença menor que 2 minutos. A lista do mês usa o mesmo campo como segundo critério de ordem, depois da data do lançamento. O campo não é editável e não aparece na tela.

> "[teste da Fase 6, resposta simulada] aprovado. Pode seguir com a construção até o fim." (2026-11-27, 0001-register-transaction, portão do plano v2)

## Alternativas consideradas
- Dois campos, um para o RL-12 e outro para a ordem: duplicaria a mesma informação e poderia divergir.
- Momento enviado pelo navegador: o relógio do navegador pode estar errado ou ser alterado; o servidor valida de novo (transactions-003, seção 6.3 regra 3).
- Ordenar pelo id do lançamento: depende de como o banco gera ids e não serve para medir os 2 minutos.

## Consequências
- Exatamente 2 minutos de diferença não é duplicado, porque o RL-12 diz "menos de 2 minutos". [inferred] (de RL-12, transactions-002; AC-27 com 1:59 e AC-29 com 2:01)
- A função de registro recebe o instante atual como parâmetro, para os testes fixarem a hora sem mudar o código de produção. (work/0001-register-transaction/plan.md, T-12 e T-13)
- Editar um lançamento (TRA-R11, demanda futura) não muda esse campo. [inferred] (o campo marca o registro, não a última alteração)

## Onde se aplica
- modules/transactions/prd.md, RL-12, TRA-R07 e TRA-R09
- decisions/0007-month-list-order.md
- work/0001-register-transaction/spec.md, AC-27, AC-29, AC-32 e AC-35
- work/0001-register-transaction/plan.md, T-02, T-10, T-12 e T-14
