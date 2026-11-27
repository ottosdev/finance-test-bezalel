---
demand: 0004-record-transactions-decisions
created: 2026-11-27
kind: knowledge
modules: [transactions, categories, credit-cards, auth]
state: done
---

# 0004 · Registrar as decisões das demandas 0001 e 0002

## Como o usuário escreveu
> Registrar as decisões tomadas nas demandas 0001 e 0002.

## Triagem
- **Tipo:** knowledge, porque o pedido é registrar decisões em `bezalel/decisions/`, sem código. [inferred] (pedido do usuário; bezalel-core, princípio 4)
- **Módulo principal:** transactions. [confirmed] (modules/transactions/status.md, "Decisões tomadas" e "Problemas conhecidos", item em aberto sobre as decisões da 0001 e da 0002)
- **Também toca:**
  - categories: na 0001, só as 16 categorias padrão; na 0002, categoria desativada mantida na edição e troca só com ativas. [confirmed] (0001/request.md, "Mensagens posteriores", item 2; 0002/spec.md, "Respostas do usuário", item 11)
  - credit-cards: na 0001, cartão e parcelas saíram para uma demanda futura; na 0002, edição de compra parcelada (TRA-R19) e os itens 8, 9 e 10, que vão para a futura demanda de cartão. [confirmed] (0001/request.md, item 4; 0002/handoffs/03-analyst.md, riscos 3 e 4)
  - auth: sem login, o responsável e quem cancela são escolhidos no formulário; quem digitou não é guardado. [confirmed] (modules/transactions/status.md, "Decisões tomadas", itens 1 e 2)
  - Nenhum PRD ou chunk desses módulos muda por esta demanda. [inferred] (o pedido é só registrar)
- **Requisitos do PRD envolvidos:** TRA-R03, TRA-R09, TRA-R12, TRA-R15, TRA-R19 e as regras RL-03 e RL-12, além de "Fora do escopo" (quem digitou). [confirmed] (modules/transactions/status.md, "Decisões tomadas"; 0002/handoffs/03-analyst.md)
- **Estado do módulo agora:** not-started; PRD aprovado em 2026-11-27. [confirmed] (modules/transactions/status.md; modules/transactions/index.md, linha 13)
- **Chunks para ler primeiro:** nenhum é necessário. A fonte são as respostas do usuário em 0001/spec.md e 0002/spec.md ("Respostas do usuário"), os handoffs 03 e 04 das duas demandas e a seção "Decisões tomadas" do status.md. Se precisar de contexto de regra: transactions-002 (RL-03, RL-10, RL-12) e transactions-004 (recorrentes).

## Riscos vistos na triagem
- `bezalel/decisions/` não existe. Esta demanda cria a pasta e numera as decisões a partir de 0001, pelo template `decision.md`. [confirmed] (Glob vazio em bezalel/decisions/)
- A lista de decisões não está fechada. O status.md tem 6, mas os handoffs citam outras: lista simples do mês e sua ordem, maiúsculas nos duplicados (0001); escopo das respostas da 0001 para o módulo, recorrentes só com "Repetir do mês anterior", dia inexistente, VL-17, categoria desativada, visão só por pessoa e cancelados marcados (0002). Falta definir o que vira arquivo de decisão e o que já é só regra do PRD. [confirmed] (0001/handoffs/03-analyst.md e 04-analyst.md; 0002/handoffs/03-analyst.md, risco 2; 0002/spec.md, "Respostas do usuário")
- Várias decisões foram tomadas aceitando sugestões ("Concordo com as sugestões em 1, 2, 3..."). A citação literal do usuário é curta; o texto da sugestão aceita precisa vir da spec da época, sem reescrever a regra. [confirmed] (0002/spec.md, linha 164)
- A mesma decisão aparece nas duas demandas (responsável sem login, quem digitou, espaços nas pontas). Um arquivo por decisão, citando as duas demandas. [confirmed] (modules/transactions/status.md, "Decisões tomadas")
- A mensagem "Escolha quem está cancelando." foi decidida na 0003, fora do pedido literal. [confirmed] (0003/request.md, "Mensagens posteriores", item 3)
- Registrar as decisões deixa desatualizado o item em aberto do status.md de transactions. Atualizar o status.md não está no pedido literal. [confirmed] (modules/transactions/status.md, "Problemas conhecidos", item 1)
- A lacuna de recorrentes em context.md foi respondida na 0002 (item 1), mas continua aberta. Fechá-la está fora desta demanda, a menos que o usuário a inclua. [confirmed] (context.md, "Lacunas em aberto"; 0002/handoffs/03-analyst.md, risco 1)
- A 0001 está em `state: spec`. As decisões dela foram tomadas na spec v3 aprovada, mas ainda podem mudar no plano. [confirmed] (0001/request.md, frontmatter)

## Mensagens posteriores
- 2026-11-27 · respostas do usuário à spec v1: "1. Mantém as 15, sem juntar. 2. Não. 3. Sim. 4. Fica para depois. Pode ir para o portão."
- 2026-11-27 · spec v2 aprovada pelo usuário ("aprovado"); decisões 0001 a 0015 passam a `accepted`.
