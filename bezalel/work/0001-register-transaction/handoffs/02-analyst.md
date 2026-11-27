---
demand: 0001-register-transaction
from: analyst
to: orchestrator
created: 2026-11-27
updated: 2026-11-27
verdict: warning
---

# Handoff 02 · analista → orquestrador

## O que foi feito
- [spec.md](../spec.md) versão 1, `approved: false`. Chunks citados: transactions-001, transactions-002, transactions-003, categories-001.
- Escopo: receita, e despesa em dinheiro, débito ou Pix; 16 categorias padrão filtradas pelo tipo; responsável manual (Otto ou Luana); VL-01 a VL-12; aviso de duplicado (RL-12); mensagens de sucesso.
- 29 critérios de aceite (AC-01 a AC-29), com limites concretos: valor 0,01 e 1.000.000,00/1.000.000,01; data hoje+30 (27/12/2026) e hoje+31 (28/12/2026); descrição 3/120 caracteres; observação 500; duplicado em 1:59 e 2:01.
- Fora do escopo explícito: cartão e parcelas (0002), VL-13 a VL-17, TRA-R08, login (desvio da pré-condição do caso de uso 2.4), cadastro de categorias, lista com visões, edição e cancelamento.

## O que não foi feito
- Nenhuma regra inventada. AC-23 (responsável vazio) e AC-24 acima de 500 caracteres ficam com mensagem `[gap]`.
- Não li credit-cards-001/002 nem dashboard-001.

## Perguntas em aberto (7)
1. Responsável: abre vazio ou com nome? Mensagem quando vazio (sem VL).
2. Mensagem para observação acima de 500 caracteres.
3. Guardar quem digitou (RL-08)?
4. Seção 6.2 da fonte, ausente dos chunks.
5. O que a "lista de lançamentos do mês" mostra nesta demanda, e de qual mês (TRA-R09/R10 fora).
6. Fuso horário de "hoje".
7. Espaços e maiúsculas na descrição (tamanho e duplicados).

## Riscos e pedidos fora da pasta da demanda
- Sem login, a aplicação fica sem controle de acesso; registrar como decisão ao fechar a demanda.
- PRD de transactions: as perguntas 1, 5, 6 e 7 são lacunas novas, ainda não listadas em "Lacunas em aberto"; o PRD deve recebê-las. As linhas TRA-R13 e TRA-R14 continuam unidas (linha 34).
- Se a seção 6.2 tiver regras de lançamentos, a base de conhecimento precisa de um chunk novo, e a spec pode mudar.

## Veredito
- warning: a spec faz sentido e cobre o pedido, mas há 7 perguntas abertas; as perguntas 1, 2 e 5 mudam critérios de aceite ou telas.
