---
id: transactions-003
module: transactions
source: manual-regras-financeiras.md
location: pages 14-15 (sections 6.1 and 6.3)
kind: validation
summary: Tabela de validações dos lançamentos VL-01 a VL-17 com as mensagens exatas, e as 4 regras gerais das mensagens (junto do campo, todas de uma vez, no navegador e no servidor, formulário mantém os dados).
tokens: 650
---

# 6. Validações e mensagens

### 6.1 Validações dos lançamentos

| Código | Situação | Mensagem |
|---|---|---|
| VL-01 | Valor vazio | "Informe o valor." |
| VL-02 | Valor zero ou negativo | "O valor deve ser maior que zero." |
| VL-03 | Valor com mais de duas casas decimais | "Use no máximo duas casas decimais." |
| VL-04 | Valor acima de R$ 1.000.000,00 | "Valor acima do permitido. Confira o número digitado." |
| VL-05 | Data vazia | "Informe a data." |
| VL-06 | Data inválida (como 31 de fevereiro) | "Data inválida." |
| VL-07 | Data mais de 30 dias no futuro | "A data não pode passar de 30 dias a partir de hoje." |
| VL-08 | Descrição com menos de 3 caracteres | "A descrição deve ter pelo menos 3 caracteres." |
| VL-09 | Descrição com mais de 120 caracteres | "A descrição deve ter no máximo 120 caracteres." |
| VL-10 | Categoria vazia | "Escolha uma categoria." |
| VL-11 | Categoria incompatível com o tipo | "Esta categoria não pode ser usada neste tipo de lançamento." |
| VL-12 | Despesa sem forma de pagamento | "Escolha a forma de pagamento." |
| VL-13 | Cartão vazio com forma "cartão" | "Escolha o cartão." |
| VL-14 | Cartão inativo | "Este cartão está inativo." |
| VL-15 | Parcelas fora de 1 a 24 | "O número de parcelas deve ser de 1 a 24." |
| VL-16 | Parcela menor que R$ 0,01 | "O valor é pequeno demais para esse número de parcelas." |
| VL-17 | Data em mês fechado | "Este mês já foi fechado. Registre um ajuste no mês atual." |

<!-- page 15 -->

### 6.3 Regras gerais das mensagens

1. As mensagens aparecem junto do campo com problema, não em uma janela
   separada.
2. Todas as validações do formulário são mostradas de uma vez, e não uma
   por vez.
3. As validações são feitas no navegador, para responder rápido, e de novo
   no servidor, porque o servidor nunca confia no que vem do navegador.
4. O formulário mantém tudo o que o usuário digitou quando uma validação
   falha.
