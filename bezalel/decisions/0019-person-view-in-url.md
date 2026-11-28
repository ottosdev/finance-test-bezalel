---
decision: 0019-person-view-in-url
date:
demand: 0006-filter-person-view
recorded_in: 0006-filter-person-view
modules: [transactions]
status: accepted
superseded_by:
---

# 0019 · A visão escolhida (Otto, Luana ou Casal) fica no endereço da página, no parâmetro `visao`

## Contexto
A spec da 0006 pede que a visão escolhida se mantenha ao registrar, ao recarregar e ao ir para a lista de outro mês, e que abrir o app de novo pelo endereço inicial `/` comece em "Casal" (AC-09, AC-10, AC-13, AC-14, AC-15). A spec não diz onde a visão fica guardada; a escolha molda as próximas telas que levam o usuário entre listas (navegação entre meses, cancelamento, edição) e o painel. [confirmed] (work/0006-filter-person-view/spec.md, "No escopo" e AC-09 a AC-15; handoffs/05-architect.md, "Riscos")

## Decisão
- A visão vai no endereço: `/lancamentos/AAAA-MM?visao=otto` ou `?visao=luana`. "Casal" é o endereço sem o parâmetro.
- A lista do mês lê `visao` no servidor e filtra pelo responsável (RL-08) na consulta do mês, sem mudar a ordem da decisão 0007.
- Todo link ou redirecionamento que sai da lista e volta para ela (formulários de nova despesa e nova receita, e as telas futuras) leva o parâmetro adiante. Se o lançamento gravado tem responsável fora da visão, a volta é sem o parâmetro ("Casal").
- Um valor de `visao` que não existe abre em "Casal", sem mensagem. [confirmed] (work/0006-filter-person-view/request.md, respostas ao plano v1, resposta 2)
- O link "Voltar" do formulário leva para a lista do mês atual na visão escolhida, não para `/`. [confirmed] (mesma mensagem, resposta 1)
- Trocar de visão substitui o endereço atual, sem criar passo no histórico do navegador. [confirmed] (mesma mensagem, resposta 3)
- `/` continua levando para a lista do mês atual sem o parâmetro, por isso abre em "Casal".
- Nada é guardado no navegador (sem cookie, sem armazenamento local) e nada no banco.

> "Aprovo o plano e a decisão 0019: OK, aprovado." (usuário, 2026-11-28, gate do plano v2 da demanda 0006)

## Alternativas consideradas
- Armazenamento local do navegador (localStorage ou sessionStorage): mantém a visão ao recarregar, mas abrir `/` de novo teria de apagar a escolha de propósito para cumprir o AC-14, e a primeira tela desenhada no servidor viria em "Casal" e depois trocaria no navegador.
- Cookie: o servidor leria a visão, mas ela valeria também ao abrir `/` de novo, o que contraria o AC-14 sem regra extra.
- Filtrar só no navegador, com todas as linhas do mês: funciona, mas cada tela futura teria de repetir o filtro; no servidor ele fica num lugar só.

## Consequências
- Telas futuras que voltam para a lista (navegação entre meses e cancelados de TRA-R09, cancelamento de TRA-R12, edição de TRA-R11 e TRA-R19) devem levar `visao` adiante. (modules/transactions/prd.md, TRA-R09, TRA-R10; work/0006-filter-person-view/spec.md, "Fora do escopo")
- Com login (módulo auth), a visão padrão ligada ao usuário pode trocar o padrão "Casal" sem mudar o endereço. (decisão 0001; prd.md, "Depende de outros módulos")
- O endereço pode ser salvo ou compartilhado já com a visão.

## Onde se aplica
- modules/transactions/prd.md, TRA-R10
- work/0006-filter-person-view/spec.md, AC-09 a AC-15
- work/0006-filter-person-view/plan.md, T-01, T-03, T-05 e T-06
