---
demand: 0005-close-recurring-gap
created: 2026-11-27
kind: knowledge
modules: [transactions]
state: done
---

# 0005 · Fechar a lacuna de lançamentos recorrentes no context.md

## Como o usuário escreveu
> Fechar a lacuna de lançamentos recorrentes no context.md.

## Triagem
- **Tipo:** knowledge, porque o pedido é fechar uma lacuna aberta de `context.md`, sem código. [inferred] (pedido do usuário; context.md, "Lacunas em aberto", linha 32)
- **Módulo principal:** transactions. [confirmed] (knowledge/index.md, linha de transactions; modules/transactions/index.md, resumo de transactions-004)
- **Também toca:** nenhum. A regra dos recorrentes só aparece em transactions; nenhum chunk relacionado de outro módulo trata de recorrentes. [inferred] (modules/transactions/index.md, "Chunks relacionados")
- **Requisitos do PRD envolvidos:** TRA-R16, as regras LR-01 a LR-03 e a linha de recorrentes em "Fora do escopo". [confirmed] (modules/transactions/prd.md, linhas 38, 95-97 e 106)
- **Estado do módulo agora:** not-started; PRD aprovado em 2026-11-27. [confirmed] (modules/transactions/index.md, linhas 13 e 14)
- **Chunks para ler primeiro:** transactions-004 (só se precisar confirmar LR-01 a LR-04). A resposta principal está na decisão 0009 (`bezalel/decisions/0009-recurring-only-repeat-previous-month.md`, `status: accepted`).

## Riscos vistos na triagem
- A resposta já existe: decisão 0009 (aceita), vinda da resposta do usuário na 0002 (revisão da v1, item 1), e o PRD já a reflete. A demanda deve só marcar a lacuna como fechada, citando essa evidência, sem criar regra nova. [confirmed] (decisions/0009-recurring-only-repeat-previous-month.md, "Decisão" e "Consequências"; prd.md, linha 106)
- Na 0004 o usuário escolheu deixar esta lacuna aberta ("4. Fica para depois."). Este pedido novo é a continuação dessa escolha, não uma contradição. [confirmed] (work/0004-record-transactions-decisions/spec.md, linha 144; AC-13)
- A pergunta da lacuna tem duas partes: "entram desde o início" ou "ficam para depois". A resposta da 0009 é intermediária: só "Repetir do mês anterior" agora, geração automática numa versão futura (LR-04). O novo texto deve dizer as duas partes, sem simplificar para "sim" ou "não". [inferred] (context.md, linha 32; decisão 0009; transactions-004, LR-04)
- A lacuna não nasceu de um item específico de context.md. Falta definir se algum item (por exemplo, "Objetivo") recebe uma linha nova ou se só a lacuna é marcada `[x]`. [inferred] (context.md, linhas 13-14 e 31-32; commands/demand.md, passo de aprovação de knowledge)
- O analista não edita `context.md`: escreve a mudança exata em "Mudanças no conhecimento", e ela é aplicada no portão. `language` e `mode` não mudam. [confirmed] (agents/analyst.md, linha 70)

## Mensagens posteriores
- 2026-11-27 · resposta do usuário à spec v1: "1. Só o item em aberto. 2. Sim, adiciona a linha no histórico. Pode ir para o portão."
- 2026-11-27 · spec v2 aprovada pelo usuário
