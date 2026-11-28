# 04 · architect → orchestrator

## Modo
prototype (spec v2, aprovada em 2026-11-28).

## O que foi feito
- [prototype/index.html](../prototype/index.html): arquivo único, sem build nem rede, com os dados dos critérios de aceite da spec. Visual igual ao da lista atual (protótipo da 0001 e src/app/globals.css; context.md, "Layout e design").
- Tela 1 · Lista do mês, 7 estados: abrir em "Casal" (AC-09, AC-03, AC-07), Otto (AC-01, AC-06), Luana (AC-02, AC-04), outubro em Otto (AC-05), visão vazia, Luana em outubro (AC-08), recarregar em Otto (AC-13), abrir de novo por `/` (AC-14).
- Tela 2 · Lista depois de registrar, 5 estados: Cinema na visão Luana (AC-10), Cinema na visão Otto, que passa para Casal (AC-11), Freela na visão Luana, que passa para Casal (AC-12), Livro em outubro na visão Otto (AC-13), Presente em outubro, que passa para Casal (AC-15).
- Em qualquer estado, clicar numa visão troca a lista no desenho (AC-06). Todos os 15 AC aparecem em alguma legenda.
- Textos: "Otto", "Luana", "Casal", "Despesa registrada.", "Receita registrada." copiados da spec. Título, botões e colunas iguais à lista atual (src/components/month-list.tsx). Nenhum texto novo.
- Os formulários não mudam (spec, "Telas") e não foram desenhados.

## Perguntas em aberto
1. Forma da escolha: controle segmentado com três botões lado a lado, a visão atual em laranja. (suggestion)
2. Ordem das opções: "Otto", "Luana", "Casal", como na spec. (suggestion)
3. Posição: logo abaixo do título e dos botões "Nova despesa" e "Nova receita", acima da tabela, à esquerda. (suggestion)
4. Rótulo antes da escolha: nenhum, porque a spec não traz texto para ele. O título do mês não muda com a visão. (suggestion)
5. Depois de registrar, se o usuário troca de visão, a mensagem de sucesso e o destaque somem, como já fazem hoje quando ele começa outra ação (PB-05, PB-06 da 0001). (suggestion)

## Riscos (para o plano)
- AC-11, AC-12, AC-15: a troca para "Casal" não tem texto que a explique, porque a spec não tem um. O usuário pode estranhar a troca. Se quiser um aviso, ele volta para a spec.
- AC-10: o destaque da linha nova dentro da visão vem do comportamento atual (month-list.tsx, PB-06). [inferred]
- Onde a visão fica guardada (endereço ou armazenamento) continua para o plano. A barra de endereço do protótipo mostra só o caminho.

## Verdict
warning: 5 sugestões de forma esperam resposta; nenhuma muda regra nem AC.
