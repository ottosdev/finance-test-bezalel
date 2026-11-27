---
demand: 0002-approve-transactions-prd
from: analyst
to: orchestrator
created: 2026-11-27
verdict: warning
---

# Handoff 03 · analista → orquestrador

## O que foi feito
- [spec.md](../spec.md) versão 2, `approved: false`. A resposta do usuário de 2026-11-27 está registrada literalmente em "Respostas do usuário"; as perguntas 1 a 12 estão marcadas como respondidas. Os critérios agora são AC-01 a AC-14.
- Rascunho do [prd.md](../../../knowledge/modules/transactions/prd.md) atualizado, ainda com `approved: false` e `approved_on` vazio:
  - TRA-R03: o conflito foi resolvido (vazio sem login, usuário atual com login).
  - O que veio da 0001 (TRA-R05, TRA-R09, RL-03, RL-12, espaços na descrição) passou de [inferred] a [confirmed].
  - Requisitos atualizados: TRA-R09 a TRA-R12 e TRA-R14 a TRA-R16; TRA-R18 ganhou o texto do aviso.
  - Novo TRA-R19: edição de compra parcelada. A tabela agora tem 19 linhas.
  - "Fora do escopo": novas linhas para quem digitou, filtros extras e edição de cartão ou data da parcelada.
  - "Lacunas em aberto": saíram as 12 antigas e entraram 2 novas.
- O que não foi feito: status.md, context.md, índices, chunks, decisões e os PRDs de outros módulos não mudaram.

## Perguntas em aberto
- 13. Qual a mensagem para motivo do cancelamento acima de 500 caracteres, e um motivo só com espaços conta como vazio? A sugestão está na spec.
- 14. Sem login, de onde vem "quem cancelou" (RL-10)? A sugestão está na spec.

## Riscos
1. A lacuna de recorrentes em context.md já tem resposta (item 1). Fechá-la cabe ao orquestrador, porque está fora da pasta desta demanda.
2. Decisões a registrar em `bezalel/decisions/` ao fechar a demanda: o ajuste (item 4, pedido explicitamente), o escopo do módulo para as respostas da 0001 (item 2), o responsável sem login (item 3) e quem digitou (item 6). Somam-se às pendências da 0001.
3. Os itens 8, 9 e 10 entram na futura demanda de cartão, que ainda não tem número.
4. TRA-R19 aplica a edição a todas as parcelas, inclusive às de fatura já fechada. Isso foi aceito como sugerido. Como são só campos descritivos, não mudam o total da fatura.

## Veredito
- warning: a spec e o PRD estão coerentes, mas há 2 perguntas novas, que vieram das respostas. Para o portão, cada uma precisa de resposta ou de aceite explícito como lacuna.
