---
demand: 0001-register-transaction
created: 2026-11-27
kind: feature
modules: [transactions, categories]
state: spec
---

# 0001 · Registrar despesa ou receita com categoria e responsável

## Como o usuário escreveu
> Quero poder registrar uma despesa ou uma receita, escolhendo a categoria e quem é o responsável (eu ou a Luana).

## Triagem
<!-- Revisada em 2026-11-27 com as respostas do usuário (ver "Mensagens posteriores"). -->
- **Tipo:** feature, porque o módulo de Lançamentos está `not-started` e o pedido traz um comportamento novo (registrar lançamentos). [inferred] (transactions/status.md, "O que existe: Nada ainda")
- **Escopo desta demanda:** receita, e despesa paga em dinheiro, débito ou Pix. Despesa no cartão e parcelas ficam para uma demanda 0002, ainda não aberta. [confirmed] (resposta do usuário, 2026-11-27, item 4)
- **Módulo principal:** transactions. [confirmed] (knowledge/index.md, linha do módulo transactions: "Receitas e despesas com valor, data, descrição, categoria e pessoa (Otto ou Luana)")
- **Também toca:**
  - categories: o formulário escolhe uma das 16 categorias padrão, já carregadas, compatível com o tipo. Cadastro de categorias fora desta demanda. [confirmed] (resposta do usuário, 2026-11-27, item 2; categories-001; RL-07)
- **Não toca mais:**
  - auth: o responsável é escolha manual entre Otto e Luana por enquanto; não há login nesta demanda. [confirmed] (resposta do usuário, 2026-11-27, item 3)
  - credit-cards: movido para a 0002. [confirmed] (resposta do usuário, 2026-11-27, item 4)
- **Requisitos do PRD envolvidos:**
  - TRA-R01, só para despesa em dinheiro, débito ou Pix (sem cartão nem parcelas).
  - TRA-R02 e TRA-R04 completos.
  - TRA-R03 em parte: a data de hoje como padrão continua valendo. O responsável padrão igual ao usuário atual não se aplica, porque não há login. As parcelas não se aplicam.
  - TRA-R05 (VL-01 a VL-17), menos as validações de cartão e parcelas e a VL-17 (mês fechado ainda não existe).
  - TRA-R06 e TRA-R07.
  - Fora: TRA-R08 (vai para a 0002) e TRA-R14 (depende do fechamento do mês).
- **PRD:** o usuário aceitou o PRD de transactions como está para esta demanda. O arquivo continua com `approved: false`. [confirmed] (resposta do usuário, 2026-11-27, item 1; transactions/prd.md, frontmatter)
- **Estado atual do módulo:** not-started (transactions/status.md).
- **Chunks para ler primeiro:** transactions-002, transactions-003, categories-001, transactions-001.

## Riscos vistos na triagem
- Sem login, a aplicação fica sem controle de acesso até o módulo auth existir. Isso desvia da pré-condição de usuário autenticado do caso de uso (transactions-002, seção 2.4). A spec deve deixar o desvio explícito. Como decisão, ele deve ser registrado em `bezalel/decisions/` ao fechar a demanda. [inferred] (resposta do usuário, item 3; transactions/prd.md, "Depende de outros módulos")
- TRA-R03 em parte e TRA-R01 sem cartão são desvios temporários do PRD. Eles devem constar na spec como fora do escopo desta demanda, não como regras novas. [inferred] (respostas do usuário, itens 3 e 4)
- O PRD continua com `approved: false` no arquivo. A aceitação do usuário vale só para esta demanda. [confirmed] (resposta do usuário, item 1)
- Lacunas do PRD que esta demanda ainda atinge [gap]:
  - Guardar também quem digitou, além do responsável (RL-08)? Sem login, isso também não teria de onde vir.
  - Qual mensagem usar para observação com mais de 500 caracteres?
  - A seção 6.2 da fonte não está nos chunks. (transactions/prd.md, "Lacunas em aberto")
- O PRD tem as linhas TRA-R13 e TRA-R14 unidas na mesma linha da tabela, um defeito de formatação. Não afeta esta demanda. [confirmed] (transactions/prd.md, linha 34)

## Mensagens posteriores
- 2026-11-27 (resposta do usuário às perguntas da triagem, repassada pelo coordenador):
  > 1. O PRD vale como está para esta demanda. 2. Só as 16 categorias padrão, já carregadas. 3. Sim, por enquanto o responsável é escolha manual entre Otto e Luana. 4. Sim, divide: cartão e parcelas ficam para a 0002. A 0001 é receita e despesa em dinheiro, débito e Pix.
- Divisão proposta, a abrir depois: 0002-card-expense-installments, "despesa no cartão com parcelas distribuídas nas faturas" (TRA-R01 parte cartão, TRA-R08; credit-cards-001, credit-cards-002).
- 2026-11-27 · spec v3 aprovada pelo usuário
