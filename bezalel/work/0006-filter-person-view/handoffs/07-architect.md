# 07 · architect → orchestrator

## Modo
plan, revisão (v1 → v2) com as respostas do usuário às 3 perguntas do plano (request.md, "Mensagens posteriores", 2026-11-28).

## O que foi feito
- [plan.md](../plan.md) v2, `updated: 2026-11-28`, `approved: false`.
- Resposta 1 ("Voltar" mantém a visão): T-01 (endereço da lista usado pelo "Voltar"), T-06 ("Voltar" vai para a lista do mês atual na visão escolhida, não para `/`), T-07 (teste R1), T-08 (ajustar checagem do destino do "Voltar" em tests/e2e/register.spec.ts, só se existir).
- Resposta 2 (valor desconhecido abre em "Casal", sem mensagem): T-01, T-02, T-05, T-07 (teste R2).
- Resposta 3 (sem passo no histórico): T-05 (troca substitui o endereço), T-07 (teste R3).
- Nova tabela "Cobertura das respostas do plano" (R1 a R3); cobertura dos AC-01 a AC-15 sem mudança.
- Perguntas 1 a 3 marcadas como respondidas, com a citação literal em "Respostas do usuário".
- Rascunho [0019](../../../decisions/0019-person-view-in-url.md) ganhou as três regras; continua `proposed`, citação "pending: plan gate".
- Nenhuma tarefa nova; nenhum arquivo novo além dos já marcados `new`.
- request.md e spec.md não foram alterados.

## Não feito
- Não marquei o plano como aprovado nem aceitei a 0019: a mensagem do usuário traz o OK do gate, mas registrar isso cabe a quem conduz o fluxo.

## Riscos
- O destino do "Voltar" muda de `/` para `/lancamentos/AAAA-MM`; visualmente igual em "Casal", mas um teste existente que confira o endereço exato quebraria (T-08 cobre).
- Os demais riscos da v1 continuam (teste AC-33 da 0001, volta em "Casal" fora da visão, telas futuras levando `visao`).

## Perguntas em aberto
Nenhuma. As respostas não contradizem a spec (R2 segue o padrão de AC-09; R1 e R3 tratam de pontos que a spec não cobre).

## Verdict
approved: plano v2 completo, 15 AC cobertos por tarefa e teste, sem perguntas abertas; pronto para o gate do usuário.
