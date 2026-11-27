---
bezalel_version: 0.1.0
created: 2026-11-27
mode: new
language:
  conversation: en
  documents: pt-BR
  sources: keep-original
---

# Contexto

## Objetivo
- Aplicação web de finanças pessoais do casal: registrar receitas e despesas, acompanhar cartões de crédito com compras parceladas em vários meses e ver o fechamento do mês. [confirmed] (respostas do usuário no init)

## Público
- Otto e Luana, um casal, usando **uma única conta compartilhada** com duas visões (Otto e Luana). [confirmed] (resposta do usuário no init; substitui a resposta anterior "só eu uso")
- Os dois juntam todos os ganhos e pagam todas as despesas juntos; não há despesas pessoais fora do caixa comum. [confirmed] (resposta do usuário no init)
- Cada lançamento indica de quem é (Otto ou Luana), para ver tudo o que cada um comprou e recebeu, separado ou somado. [confirmed] (user approved in init; de "uma conta com 2 visões diferentes" e "preciso saber tudo o que compram e entra na conta")

## Restrições
- Obrigatório: aplicação web. [confirmed] (resposta do usuário no init)
- Proibido: nada. [confirmed] (resposta do usuário no init)

## Layout e design
- Nenhum design system ainda. Direção: minimalista, preto e laranja. [confirmed] (resposta do usuário no init)

## Fontes
- Nenhuma documentação existente. [confirmed] (resposta do usuário no init)

## Lacunas em aberto
- [x] Lançamentos recorrentes (salário, aluguel, assinaturas) entram no módulo de Lançamentos desde o início ou ficam para depois? Resposta: nesta versão, os recorrentes não são gerados automaticamente; o módulo de Lançamentos oferece só "Repetir do mês anterior". A geração automática fica para uma versão futura e deve ser decidida antes de ser construída. [confirmed] (decisions/0009-recurring-only-repeat-previous-month.md, accepted; resposta do usuário em 2026-11-27 na demanda 0002, revisão da v1, item 1; transactions-004, LR-01, LR-02 e LR-04)
