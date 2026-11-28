---
demand: 0006-filter-person-view
from: evaluator
to: orchestrator
mode: delivery
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: approved
---

# Handoff 22 · evaluator → orquestrador

## O que foi feito
- O [delivery.md](../delivery.md) foi reescrito com o template atual do plugin (report.md virou delivery.md). Fica `approved: false`.
- R-01 (must, handoffs/18-reviewer.md): "Mudanças no conhecimento" agora traz só linhas que o fechamento pode aplicar: status.md e a nota de que `knowledge/index.md` e `stack.md` não mudam.
  - Saíram as linhas da data da 0019, das decisões novas 0020 a 0022 e de "Nova demanda separada". Saiu também o link para 0020 a 0022 em "Decisões tomadas" do status.
  - Seguindo a resposta do usuário (request.md, "Mensagens posteriores", 2026-11-28), a data da 0019 e as respostas 1 a 3 da spec estão em "Pendências e riscos", indo para uma demanda de conhecimento separada. Há também uma linha nova em "Problemas conhecidos" do status sobre isso.
  - O `pnpm dev` limitado a 127.0.0.1 continua como pendência para uma demanda separada, com a linha do status como antes.
- R-02 (should): nova linha em "Problemas conhecidos" do status para o grupo de visões sem nome acessível, aceito pelo usuário.
- Testes atualizados: C-01 e C-02 (handoffs/19-developer.md); T-01, R1 e mais 5 testes de `viewHref` (handoffs/20-qa.md, 21-qa.md). Agora são 172 Vitest e 96 Playwright, 268 no total; typecheck e build passam. A linha "Testes" e o histórico do status foram corrigidos.
- O delivery.md anota que o ramo "fora de novembro" de AC-09, AC-14 e R1 só roda a partir de 01/12/2026.
- [evals.md](../evals.md): uma linha a mais em "Rodadas" sobre as mudanças depois da rodada 1.

## O que não foi feito
- As sondas não foram rodadas de novo depois de C-01 e C-02. Os endereços não mudaram e os 96 testes de fluxo passam (handoffs/21-qa.md).
- O status.md, as decisões e o index.md não foram mudados: o fechamento aplica as mudanças depois do OK do usuário.

## Riscos e pedidos fora da pasta da demanda
- O princípio 4 fica aberto para a 0006 até a demanda de conhecimento separada registrar a data da 0019 e as respostas 1 a 3 da spec. [confirmed] (handoffs/18-reviewer.md, P1)

## Verdict
- approved: delivery.md escrito, com os achados R-01 e R-02 resolvidos. O próximo passo é o gate de fechamento do usuário.
