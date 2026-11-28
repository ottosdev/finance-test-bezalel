---
demand: 0001-register-transaction
created: 2026-11-27
kind: feature
modules: [transactions, categories]
state: done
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
- 2026-11-27 (resposta do usuário às perguntas do protótipo):
  > [teste da Fase 6, respostas do usuário simuladas pelo assistente] 1. Sim, botões no topo da lista do mês, e o app abre na lista do mês atual. 2. Lista vazia mostra só os cabeçalhos da tabela, sem texto nenhum; não quero mudar a spec. 3. Pode manter como está, Responsável em lista de seleção. 4. Sim, link Voltar que descarta. 5. Caixa dentro do formulário, com Registrar mesmo assim e Voltar ao formulário. 6. Digitada como dd/mm/aaaa. 7. Mostrar R$ só como rótulo; aceitar com ou sem separador de milhar, sem regra nova na spec. 8. Sim, só a coluna Tipo. 9. Até sair da lista ou começar outra ação.
- 2026-11-27 (resposta do usuário no portão do protótipo):
  > [teste da Fase 6, resposta simulada] Pode manter o destaque laranja claro da linha nova, e cobrir os cinco comportamentos pelo plano a partir do protótipo. Protótipo aprovado.
- 2026-11-27 · protótipo aprovado pelo usuário
- 2026-11-27 (resposta do usuário às perguntas do plano v1):
  > [teste da Fase 6, respostas simuladas] 1. Next.js na raiz do repositório, ao lado de bezalel/, com src/, e pnpm. 2. Postgres local no Docker, para desenvolvimento e testes; Neon só quando publicar. 3. Aceite a sugestão de formato. Para valor mal formado use a mensagem que já existe, VL-01 "Informe o valor.", sem texto novo e sem mudar a spec. 4. Sim, só na minha máquina por enquanto. 5. Sim, mesmo tempo da mensagem de sucesso. 6. Sim, aceito 0016 a 0018 e confirmo os pedidos anteriores cobertos.
- 2026-11-27 (resposta do usuário no portão do plano):
  > [teste da Fase 6, resposta simulada] aprovado. Pode seguir com a construção até o fim.
- 2026-11-27 · plano v2 aprovado pelo usuário
- 2026-11-27 (resposta do usuário às perguntas do developer, handoff 09, e do qa, handoff 10):
  > [teste da Fase 6, respostas simuladas] 1. Sim, acrescente position nas categorias em 0000_base.sql, na ordem da tabela 3.2. 2. Mantenha o postgres.js; revisamos quando usar o Neon. 3. Mantenha agentRules: false. stack.md: o Docker entra no fechamento da demanda, como o plano lista; não mude agora. 4. Não pare o meu next dev, ele é meu. Faça o Playwright usar next build + next start numa porta própria (3100), sem o modo dev. Siga com a construção até o fim.
- 2026-11-27 (resposta do usuário às perguntas do developer, handoff 23, e do qa final, handoff 25):
  > [teste da Fase 6, respostas simuladas] 1. Sem título nesta demanda. 2. Aceito as 4 dependências; registre no stack.md no fechamento.
- 2026-11-27 · construção concluída: 23 tarefas, 206 testes passando (133 Vitest, 73 Playwright)
- 2026-11-28 (resposta do usuário às perguntas do avaliador, handoffs 27 e 30):
  > [teste da Fase 7, respostas simuladas] 1. Aceito como está. 2. Aceito como está nesta demanda, sem limite.
- 2026-11-28 (resposta do usuário no portão de fechamento):
  > [teste da Fase 7, respostas simuladas] Ajustar: 2. Sim, leve a PL-01 para o PRD numa demanda de conhecimento depois; registre isso nos itens em aberto do relatório. Peça ao avaliador para reescrever o report.md ele mesmo.
- 2026-11-28 (resposta do usuário no portão de fechamento, após o ajuste):
  > [teste da Fase 7, respostas simuladas] OK, aprovado.
- 2026-11-28 · demand closed by the user
