# 06 · architect → orchestrator

## Modo
plan, primeira versão (spec v2 e protótipo aprovados pelo usuário em 2026-11-28, request.md, "Mensagens posteriores").

## O que foi feito
- [plan.md](../plan.md) v1, `approved: false`, `prototype: approved`, `prototype_approved_on: 2026-11-28`.
- Abordagem: a visão vai no endereço (`?visao=otto|luana`, "Casal" sem parâmetro); módulo puro src/domain/transactions/person-view.ts (`new`); filtro pelo responsável na consulta do mês (list-month.ts), ordem da 0007 intacta; month-list.tsx ganha o controle segmentado (P1 a P5); os formulários levam a visão e voltam em "Casal" quando o responsável fica fora dela. src/app/page.tsx não muda (AC-14).
- 8 tarefas: T-01, T-03, T-05, T-06 developer; T-02, T-04, T-07, T-08 qa. Os 15 AC têm tarefa e teste.
- Rascunho de decisão: [0019-person-view-in-url](../../../decisions/0019-person-view-in-url.md), `proposed`, citação "pending: plan gate".
- Código lido só para achar arquivos e padrões (page.tsx do mês, month-list.tsx, transaction-form.tsx, list-month.ts, register.ts, actions.ts); nada copiado.
- request.md e spec.md não foram alterados.

## Perguntas em aberto
1. "Voltar" do formulário leva a visão adiante? Sugestão: sim.
2. `visao` com valor desconhecido? Sugestão: "Casal", sem mensagem.
3. Trocar de visão cria passo no histórico? Sugestão: não.

## Riscos
- tests/e2e/month-list.spec.ts, linhas 79 a 88 (0001, "no Otto/Luana/Casal views") vai falhar: a T-08 troca pelo AC-07 desta demanda.
- Lançamento fora da visão não estaria nas linhas mostradas; o destaque depende de voltar em "Casal" (T-06).
- Telas futuras que voltam para a lista devem levar `visao` adiante (consequência da 0019).
- Na entrega, as respostas 1 a 3 da spec viram decisões novas; listado em "Conhecimento a atualizar".

## Verdict
warning: plano completo e coberto, com 3 perguntas abertas de comportamento fora da spec; pronto para o gate do usuário quando forem respondidas ou aceitas.
