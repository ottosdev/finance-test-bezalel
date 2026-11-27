---
demand: 0001-register-transaction
from: analyst
to: orchestrator
created: 2026-11-27
updated: 2026-11-27
verdict: warning
---

# Handoff 03 · analista → orquestrador

## O que foi feito
- [spec.md](../spec.md) versão 2, `approved: false`. Revisão com as respostas do usuário às 7 perguntas da v1 (2026-11-27), registradas literalmente em "Respostas do usuário".
- Chunks citados: transactions-001, transactions-002, transactions-003, categories-001, credit-cards-003 (novo: lido só para conferir a resposta 4; confere, é a seção 6.2 com VC-01 a VC-05).
- Mudanças:
  - Responsável abre vazio; AC-05 e AC-23 passam a `[confirmed]` com "Escolha o responsável.".
  - AC-24 `[confirmed]` com "A observação deve ter no máximo 500 caracteres.".
  - Fora do escopo: guardar quem digitou; validações da seção 6.2 (cartão).
  - Lista simples do mês da data gravada: AC-33, AC-34; TRA-R09/R10 fora passa a `[confirmed]`.
  - "Hoje" no horário de Brasília: AC-30; RL-03 atualizado.
  - Espaços nas pontas da descrição não contam no tamanho (AC-31) e, nos duplicados, ignorados com maiúsculas (AC-32); RL-12 atualizado.
  - AC-25 inclui "Escolha o responsável.".
- 34 critérios de aceite (AC-01 a AC-34). Os números antigos foram mantidos; AC-30 e AC-31 ficam nas seções de data e descrição.

## Perguntas em aberto (1)
8. Ordem da lista do mês. Sugestão: data mais recente primeiro; na mesma data, o último registrado primeiro.

## Riscos e pedidos fora da pasta da demanda
- Duas mensagens não têm chunk; a fonte é a resposta do usuário. O PRD de transactions deve recebê-las, e as decisões de fuso, espaços/maiúsculas e lista simples devem ir para `bezalel/decisions/` ao fechar a demanda.
- PRD: a lacuna "seção 6.2 ausente dos chunks" pode ser fechada (credit-cards-003). As lacunas "quem digitou" e "mensagem da observação" estão respondidas.
- `[inferred]`: a descrição é gravada sem os espaços das pontas (de "tira os espaços"), e os espaços do meio não mudam. O usuário pode confirmar no gate.
- Sem login: o desvio continua, a registrar como decisão.

## Veredito
- warning: a spec está completa para o pedido; falta só a pergunta 8, que muda só a ordem da lista.
