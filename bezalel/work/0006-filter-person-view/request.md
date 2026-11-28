---
demand: 0006-filter-person-view
created: 2026-11-28
kind: feature
modules: [transactions]
state: done
---

# 0006 · Filtrar a lista do mês pela visão Otto, Luana ou Casal

## Como o usuário escreveu
> Quero filtrar a lista do mês pela visão Otto, Luana ou Casal.

## Triagem
- **Tipo:** feature, porque o filtro por visão ainda não existe: TRA-R10 está `pending` e a lista do mês hoje é uma lista simples, sem filtro. [confirmed] (modules/transactions/status.md, linhas de TRA-R09 e TRA-R10)
- **Módulo principal:** transactions. [confirmed] (knowledge/index.md, linha do módulo transactions: "filtráveis por pessoa ou pelo casal"; prd.md, TRA-R10)
- **Também toca:** nenhum outro módulo. [inferred] (o pedido é sobre a lista do mês, que é do módulo transactions; as visões do painel ficam no módulo dashboard, `not-started`, fora desta demanda; auth não existe e não é necessário para escolher a visão sem login)
- **Requisitos do PRD envolvidos:**
  - TRA-R10: filtro pela visão Otto, Luana ou Casal, único filtro da lista nesta versão. [confirmed] (prd.md; decisão 0013)
  - TRA-R09: a lista do mês onde o filtro se aplica (ordem da decisão 0007; cancelados com a marca "cancelado", decisão 0014). [confirmed] (prd.md)
  - "Quem usa": "Casal" é a soma das visões Otto e Luana. [confirmed] (prd.md; transactions-001, seção 1.3)
  - TRA-R06 de forma indireta: depois de gravar, o sistema volta para a lista do mês. [inferred] (prd.md)
- **PRD:** aprovado (`approved: true`, 2026-11-27). [confirmed] (modules/transactions/prd.md, frontmatter)
- **Estado atual do módulo:** in-progress; TRA-R10 pending, TRA-R09 partial (lista simples, sem parcelas, cancelados nem navegação entre meses). [confirmed] (modules/transactions/status.md)
- **Chunks para ler primeiro:** transactions-001 (seção 1.3, visões Otto/Luana/Casal), transactions-002 (RL-08, responsável).

## Riscos vistos na triagem
- Visão padrão ao abrir a lista: não há regra escrita. Com login, a fonte liga a visão ao usuário da conta; sem login, a escolha é manual e não se sabe com qual visão a lista abre (Casal?). [gap] (prd.md, "Depende de outros módulos"; modules/auth sem chunks; decisão 0001)
- Se a visão escolhida se mantém ao voltar para a lista depois de registrar (TRA-R06), ao recarregar a página ou entre meses, não está escrito. [gap] (prd.md, TRA-R06 e TRA-R09)
- O PRD não diz se a lista mostra totais por visão (receitas, despesas, saldo). Totais por visão estão descritos para o painel (dashboard-001), módulo `not-started`. Se o usuário espera totais na lista, a demanda cresce ou toca o dashboard. [inferred] (prd.md, TRA-R09 e TRA-R10; dashboard/index.md, resumo de dashboard-001)
- A lista do mês ainda não tem cancelados, parcelas nem navegação entre meses. O filtro desta demanda vale para o que a lista mostra hoje; os outros casos de TRA-R09 entram depois e devem respeitar o filtro. [confirmed] (modules/transactions/status.md, TRA-R09)
- O filtro usa o responsável (RL-08: quem comprou ou recebeu), não quem digitou, que não é registrado nesta versão. [confirmed] (transactions-002, RL-08; decisão 0003)

## Mensagens posteriores
- 2026-11-28 · usuário, respostas à spec v1:
  > [teste da Fase 8, respostas simuladas] Aceito as 5 sugestões do analista: 1. Casal. 2. Sim nos três casos. 3. Muda para Casal e destaca a linha nova com a mensagem. 4. Não. 5. Só o cabeçalho, sem texto.
- 2026-11-28 · usuário, no gate da spec:
  > [teste da Fase 8, respostas simuladas] OK, aprovado.
- 2026-11-28 · spec v2 aprovada pelo usuário
- 2026-11-28 · usuário, respostas ao protótipo e gate do protótipo:
  > [teste da Fase 8, respostas simuladas] Aceito as 5 sugestões do arquiteto (ordem Otto, Luana, Casal), sem aviso extra. E aprovo o protótipo: OK, aprovado.
- 2026-11-28 · protótipo aprovado pelo usuário
- 2026-11-28 · usuário, respostas ao plano v1 e gate do plano:
  > [teste da Fase 8, respostas simuladas] Aceito as 3 sugestões: 1. Sim, o Voltar mantém a visão. 2. Abre em Casal, sem mensagem. 3. Não cria passo no histórico. Aprovo o plano e a decisão 0019: OK, aprovado. Pode seguir com a construção.
- 2026-11-28 · plano v2 aprovado pelo usuário
- 2026-11-28 · usuário, resposta à pergunta do developer (nome acessível do grupo de visões, handoff 12-developer):
  > [teste da Fase 8, respostas simuladas] Deixe assim nesta demanda. Pode seguir a construção até o fim.
- 2026-11-28 · construção concluída: 8 tarefas, 263 testes passando
- 2026-11-28 · usuário, resposta à pergunta da segurança (script `dev` sem `--hostname`, handoff 16-security):
  > [teste da Fase 8, respostas simuladas] Limitar o dev a 127.0.0.1 numa demanda separada. Pode seguir.
- 2026-11-28 · usuário, respostas à revisão (handoff 18-reviewer, R-01 e achados should):
  > [teste da Fase 8, respostas simuladas] Aviso: o plugin foi atualizado. O report.md agora se chama delivery.md (já renomeei o arquivo desta demanda), e o modo do evaluator agora é delivery. Siga com os arquivos atuais do plugin. Respostas: 1. Uma demanda de conhecimento separada depois, como sugerido; anote no delivery.md e no status.md. 2. Corrigir agora os quatro: T-01, C-01, C-02 e R-02.
- 2026-11-28 · usuário, resposta à pergunta da qa (teste R1 dependente do mês, handoff 20-qa):
  > [teste da Fase 8, respostas simuladas] Corrija agora junto, como a qa sugeriu. Depois siga para o delivery e o reviewer.
- 2026-11-28 · usuário, no gate de fechamento:
  > [teste da Fase 8, respostas simuladas] OK, aprovado. Pode continuar o fechamento e o passo das propostas de skill.
- 2026-11-28 · demand closed by the user
- 2026-11-28 · usuário, sobre as propostas de skill:
  > [teste da Fase 10, respostas simuladas] 1. e2e-isolated-runs: OK, aprovado. 2. layered-feature-slice: recuso.
