# 05 · architect → orchestrator

## Modo
prototype, revisão com as respostas do usuário (request.md, "Mensagens posteriores", 2026-11-28).

## O que foi feito
- [prototype/index.html](../prototype/index.html) reescrito só nas marcas: as 5 sugestões (P1 a P5) passaram de `suggestion` para `confirmed · P N`, com a data 2026-11-28. A marca agora é cinza (antes laranja), para não parecer pendente.
- Confirmado pelo usuário [confirmed] (request.md, resposta ao protótipo):
  1. Controle segmentado com três botões, a visão atual em laranja.
  2. Ordem "Otto", "Luana", "Casal".
  3. Abaixo do título e dos botões "Nova despesa" e "Nova receita", acima da tabela, à esquerda.
  4. Sem rótulo antes da escolha; o título do mês não muda com a visão.
  5. Trocar de visão depois de registrar tira a mensagem e o destaque.
- "Sem aviso extra": a legenda do AC-11 diz agora que nenhum texto explica a troca para "Casal" e que o usuário confirmou que não quer aviso. Nenhum texto novo entrou.
- O desenho do app não mudou: estados, dados, textos e legendas dos AC são os mesmos do handoff 04. Os 15 AC continuam nas legendas.
- O protótipo não foi marcado como aprovado: quem registra a aprovação é quem orquestra. request.md não foi alterado.

## Perguntas em aberto
Nenhuma.

## Riscos (para o plano)
- Onde a visão fica guardada (endereço ou armazenamento local) para cumprir AC-13 e AC-14 fica para o plano.
- AC-10: o destaque da linha nova dentro da visão vem do comportamento atual (month-list.tsx, PB-06). [inferred]
- A troca para "Casal" (AC-11, AC-12, AC-15) acontece sem texto, por escolha do usuário.

## Verdict
approved: todas as perguntas foram respondidas; o protótipo está pronto para o gate do usuário.
