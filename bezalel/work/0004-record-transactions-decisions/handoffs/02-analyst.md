---
demand: 0004-record-transactions-decisions
from: analyst
to: orchestrator
created: 2026-11-27
verdict: warning
---

# Handoff 02 · analista → orquestrador

## O que foi feito
- [spec.md](../spec.md) versão 1, `approved: false`. 11 critérios de aceite (AC-01 a AC-11), todos verificações sobre `bezalel/decisions/` e o status.md de transactions.
- `bezalel/decisions/` criada com 15 rascunhos, `status: proposed`, de 0001 a 0015 (lista em spec.md, "Mudanças no conhecimento"). Cada um cita as palavras literais do usuário e, à parte, a sugestão aceita como está na spec da época.
- Decisões das duas demandas (0001, 0003 a 0007) têm um arquivo só, com `demand: 0001-register-transaction` e a 0002 citada no corpo.
- [status.md](../../../knowledge/modules/transactions/status.md), "Decisões tomadas": as 5 linhas que viraram arquivo foram trocadas por 15 links; a linha da mensagem da 0003 ficou igual.
- Não foi feito: "Problemas conhecidos" e "Histórico" do status, context.md, prd.md, índices e chunks não mudaram.

## Perguntas em aberto
1. Quais escolhas viram decisão: as 15 propostas, ou também (a) a (g) da spec.
2. A mensagem "Escolha quem está cancelando." vira arquivo próprio (sugestão: não).
3. Atualizar "Problemas conhecidos" item 1 e "Histórico" do status (sugestão: sim).
4. Fechar a lacuna de recorrentes em context.md com a decisão 0009 (sugestão: sim, pelo orquestrador).

## Riscos
1. O texto das perguntas 1 a 12 da v1 da 0002 não existe mais: a spec v3 só guarda o resumo das sugestões aceitas (0002/spec.md, "Respostas do usuário"). As decisões 0003, 0004, 0006 e 0008 a 0014 citam esse resumo; as alternativas dessas ficaram "Nenhuma registrada".
2. Se o usuário tirar alguma decisão da lista, o arquivo precisa ser apagado e a numeração refeita; o analista não apaga arquivos.
3. categories, credit-cards e auth não têm status.md; os links ficaram só no status de transactions.
4. A 0001 está em `state: spec`; se o plano mudar algo, a decisão é substituída por outra, não editada depois de aceita.

## Veredito
- warning: a spec e os rascunhos estão coerentes, mas faltam as respostas às 4 perguntas para fechar a lista e o escopo.
