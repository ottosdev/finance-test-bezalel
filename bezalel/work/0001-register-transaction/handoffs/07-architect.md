---
demand: 0001-register-transaction
from: architect
to: orchestrator
created: 2026-11-27
updated: 2026-11-27
mode: plan
verdict: warning
---

# Handoff 07 · arquiteto → orquestrador

## O que foi feito
- [plan.md](../plan.md) v1, `approved: false`, `prototype: approved` (2026-11-27). Ele traz 23 tarefas, de T-01 a T-23: 12 de developer e 11 de qa. Todos os arquivos são `new`, porque ainda não há código.
- Os 35 ACs estão cobertos, cada um por pelo menos uma tarefa e um teste (tabela "Cobertura dos ACs").
- Os comportamentos do protótipo sem AC viraram os ids PB-01 a PB-08, com tarefas e testes próprios (T-17, T-18, T-23):
  - os cinco pedidos no portão;
  - o destaque laranja (PB-06);
  - a data dd/mm/aaaa (PB-07);
  - os rótulos e botões do protótipo (PB-08).
- Decisões propostas, `status: proposed`, com a citação "pending: plan gate":
  - [0016](../../../decisions/0016-registered-at-single-field.md): um único momento do registro, gravado pelo servidor, para o RL-12 e para a ordem da lista.
  - [0017](../../../decisions/0017-transactions-categories-base-schema.md): esquema base de categorias e lançamentos.
  - [0018](../../../decisions/0018-shared-validation-module.md): módulo de validação comum, catálogo único de mensagens, Server Action, sem biblioteca nova.
- Não redigidas:
  - fuso, espaços e maiúsculas, ordem e "sem login": já são as decisões 0004, 0005, 0006, 0007 e 0001, `accepted`, e uma decisão aceita não se edita.
  - lista simples: o usuário a classificou como só escopo na 0004 ("Mantém as 15").
- Não foram tocados: spec, request.md e status.md.

## Perguntas em aberto
1. Pasta do código e gerenciador de pacotes. Sugestão: raiz do repositório, `src/`, pnpm.
2. Banco dos testes. Sugestão: um branch Neon só para testes.
3. Valor mal formado ("1.23,45", "1234.56", letras): a spec não tem mensagem. Sugestão: aceitar só dígitos, vírgula, ponto e menos, com o ponto só em grupos de 3. O texto da mensagem precisa do usuário ou de uma revisão da spec.
4. Entrega só local, sem Vercel, até existir login? Sugestão: sim.
5. Duração do destaque da linha nova. Sugestão: igual à da mensagem de sucesso.
6. Aceitar 0016 a 0018 e confirmar que as demais já estão cobertas pelas decisões aceitas.

## Riscos
- A aprovação do protótipo e as respostas a ele estão marcadas como simuladas em request.md. O portão do plano exige o OK do próprio usuário.
- Sem login, uma URL pública exporia os dados (stack.md, "Autenticação"). Por isso a publicação ficou fora do plano.
- O T-04 depende da pergunta 3.
- Os horários fixos dos ACs são testados na unidade e na integração, com o instante passado como parâmetro. Os testes de fluxo usam datas relativas e o relógio do navegador.

## Veredito
- warning: 6 perguntas em aberto, sendo a 1 a 3 necessárias antes de construir, e aprovação do protótipo marcada como simulada. A aprovação do plano é do usuário.
