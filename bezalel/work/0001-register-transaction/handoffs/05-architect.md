---
demand: 0001-register-transaction
from: architect
to: orchestrator
created: 2026-11-27
updated: 2026-11-27
mode: prototype
verdict: warning
---

# Handoff 05 · arquiteto → orquestrador

## O que foi feito
- [prototype/index.html](../prototype/index.html): arquivo único, sem build e sem rede, com dados fictícios. Base: spec v3 (aprovada em 2026-11-27), context.md ("Layout e design": minimalista, preto e laranja) e transactions-002, seção 2.4 (só para conferir os textos das ações). Nenhum chunk novo, nenhuma fonte aberta.
- Seis blocos, um por tela da spec, cada um com seletor de estados e legenda com os AC:
  1. Entrada: "Nova despesa" e "Nova receita".
  2. Formulário de nova despesa: vazio e preenchido (AC-01, AC-02, AC-04 a AC-07, AC-30).
  3. Formulário de nova receita: vazio, preenchido e categoria vazia (AC-03 a AC-05, AC-07, AC-19).
  4. Erros, em quatro estados que juntos cobrem VL-01 a VL-10, VL-12 e as duas mensagens do usuário (AC-08, AC-09, AC-11 a AC-15, AC-17, AC-18, AC-21, AC-23 a AC-25, AC-31).
  5. Pergunta de duplicado: a pergunta, depois de voltar e depois de confirmar (AC-27, AC-28, AC-32).
  6. Após gravar e lista do mês (AC-16, AC-33, AC-34, AC-35).
- As mensagens foram copiadas literalmente de "Mensagens e textos". Rótulos, títulos, botões, cabeçalhos, posições e a ação "Voltar" estão marcados como `suggestion`.
- VL-11 (AC-20), AC-22 e AC-26 só acontecem no servidor e não têm tela. A legenda do bloco 4 diz isso.

## O que não foi feito
- A lista do mês vazia não foi desenhada, porque a spec não a nomeia. Virou a pergunta 2.

## Perguntas em aberto
1. Onde ficam "Nova despesa" e "Nova receita", e qual tela abre primeiro?
2. O que mostrar quando a lista do mês está vazia (só se ela puder ser aberta sem gravar)?
3. Confirmar rótulos, títulos, botões, cabeçalhos, "Selecione", "(opcional)" e a ordem dos campos.
4. O formulário tem a ação "Voltar"?
5. Duplicado: caixa no formulário ou janela? Quais os textos dos botões?
6. Data digitada (dd/mm/aaaa) ou escolhida num calendário?
7. Valor com "R$" à frente? O separador de milhar é obrigatório ao digitar?
8. Na lista, receita e despesa se distinguem só pela coluna Tipo?
9. A mensagem de sucesso fica até quando?

## Riscos
- Com um calendário nativo, não dá para informar 31/02/2026 no navegador. Nesse caso a VL-06 só é testável no servidor (AC-14).
- A pergunta 7 pode virar regra de entrada do valor. Se virar, ela volta para a spec.

## Veredito
- warning: o protótipo cobre todas as telas e os AC com tela, mas há 9 perguntas de apresentação em aberto. A aprovação é do usuário.
