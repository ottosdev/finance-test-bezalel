---
demand: 0006-filter-person-view
modules: [transactions]
updated: 2026-11-28
version: 2
prototype: approved
prototype_approved_on: 2026-11-28
approved: true
approved_on: 2026-11-28
chunks: [transactions-001, transactions-002]
---

# 0006 · Filtrar a lista do mês pela visão Otto, Luana ou Casal: plano

## Abordagem
A visão escolhida vai no endereço da lista, no parâmetro `visao` (`otto` ou `luana`; "Casal" é o endereço sem o parâmetro), como propõe a decisão 0019. Assim ela se mantém ao recarregar (AC-13), e `/`, que hoje leva à lista do mês atual sem parâmetro, continua abrindo em "Casal" (AC-09, AC-14) sem mudar src/app/page.tsx. Um valor de `visao` que não existe abre em "Casal", sem mensagem (resposta 2 do plano). [inferred] (spec.md, AC-09 a AC-15; src/app/page.tsx; proposta 0019; request.md, "Mensagens posteriores", 2026-11-28, respostas ao plano v1)

Um módulo TypeScript puro, sem tela nem banco, define as três visões, na ordem e na grafia da spec, lê o parâmetro e diz para qual visão a lista volta depois de gravar: a mesma, se o responsável está nela; "Casal", se não está. Ele segue o padrão de src/domain/transactions/ (decisão 0018). [confirmed] (spec.md, "Mensagens e textos" e respostas 1 a 3; decisão 0018)

A consulta do mês (src/server/transactions/list-month.ts) ganha o filtro pelo responsável (RL-08), sem mudar a ordem da decisão 0007. A página do mês lê `visao` e passa as linhas já filtradas para src/components/month-list.tsx, que mostra o controle segmentado do protótipo; trocar de visão substitui o endereço atual, sem criar passo no histórico do navegador (resposta 3 do plano). Os links "Nova despesa" e "Nova receita" levam a visão para o formulário; depois de gravar, src/components/transaction-form.tsx volta para `/lancamentos/AAAA-MM?visao=…&registrado=<id>` como hoje (TRA-R06), com a visão calculada pelo módulo. O link "Voltar" do formulário leva para a lista do mês atual na visão escolhida, em vez de `/` (resposta 1 do plano). O destaque da linha nova e a mensagem de sucesso continuam os de month-list.tsx. [confirmed] (spec.md, "Telas"; decisão 0007; request.md, respostas ao plano v1; código existente lido só para achar os arquivos e seguir o padrão: src/app/lancamentos/[mes]/page.tsx, src/components/month-list.tsx, src/components/transaction-form.tsx linhas 109 e 293, src/server/transactions/register.ts linhas 37 a 40)

Nenhuma biblioteca, tabela ou migration nova. Nenhum código foi copiado para este plano. [confirmed] (stack.md, "Camadas")

## Tarefas
| Id | Tarefa | Arquivos | ACs | Pronto quando | Quem |
|---|---|---|---|---|---|
| T-01 | Módulo das visões: as três visões na ordem "Otto", "Luana", "Casal" (P2), com os textos da spec; leitura do parâmetro `visao` (sem parâmetro ou com valor que não existe: "Casal", sem erro; resposta 2 do plano); se um responsável está numa visão; visão de volta depois de gravar (mesma visão se o responsável está nela, senão "Casal"); endereço da lista de um mês numa visão (usado também pelo "Voltar", resposta 1 do plano). Sem tela nem banco. | src/domain/transactions/person-view.ts (`new`) | AC-01, AC-02, AC-03, AC-07, AC-09, AC-10, AC-11, AC-12, AC-14, AC-15 | `pnpm typecheck` passa; os testes da T-02 passam | developer |
| T-02 | Testes de unidade do módulo das visões: rótulos e ordem exatos (AC-07); sem parâmetro dá "Casal" (AC-09, AC-14); valor desconhecido (por exemplo `joao`) dá "Casal" (resposta 2 do plano); Otto e Luana só aceitam o próprio responsável, "Casal" aceita os dois (AC-01 a AC-03); visão de volta nos casos de AC-10, AC-11, AC-12 e AC-15; endereço da lista com e sem `visao`. | tests/unit/person-view.test.ts (`new`) | AC-01, AC-02, AC-03, AC-07, AC-09, AC-10, AC-11, AC-12, AC-14, AC-15 | `pnpm test` passa | qa |
| T-03 | Consulta do mês com a visão: filtro pelo responsável em "Otto" e "Luana", sem filtro em "Casal"; mesmo mês e mesma ordem da decisão 0007. | src/server/transactions/list-month.ts | AC-01, AC-02, AC-03, AC-05, AC-08 | `pnpm typecheck` passa; os testes da T-04 passam | developer |
| T-04 | Testes de integração da consulta com os dados da spec ("Dados usados nos critérios"): contagem e ordem de AC-01, AC-02, AC-03; "Aluguel" fora de novembro e único em outubro na visão "Otto" (AC-05); outubro na visão "Luana" sem linhas (AC-08). | tests/integration/queries.test.ts | AC-01, AC-02, AC-03, AC-05, AC-08 | `pnpm test` passa | qa |
| T-05 | Lista do mês com a escolha de visão: a página lê `visao` e usa a T-03 (valor desconhecido: "Casal" marcada, sem mensagem; resposta 2 do plano); month-list.tsx mostra o controle segmentado com "Otto", "Luana", "Casal", a visão atual marcada em laranja (P1, P2), abaixo do título e dos botões "Nova despesa" e "Nova receita", acima da tabela, à esquerda, sem rótulo, e o título do mês não muda (P3, P4); escolher outra visão troca as linhas sem sair da lista e sem a mensagem e o destaque de antes (AC-06, P5), substituindo o endereço atual, sem criar passo no histórico do navegador (resposta 3 do plano); visão vazia mostra só o cabeçalho, sem texto (AC-08); colunas e valores iguais em toda visão (AC-04); nenhum outro filtro e nenhum total (AC-07); "Nova despesa" e "Nova receita" levam a visão para o formulário. Atualizar o comentário do topo de month-list.tsx, que hoje diz "no Otto/Luana/Casal views". | src/app/lancamentos/[mes]/page.tsx; src/components/month-list.tsx | AC-04, AC-06, AC-07, AC-08, AC-09, AC-13, AC-14 | `pnpm typecheck` passa; os testes da T-07 passam | developer |
| T-06 | Formulários levam a visão: as páginas de nova despesa e nova receita leem `visao` e passam para o formulário; depois de gravar, o formulário volta para a lista do mês da data gravada na visão dada pela T-01, com `registrado` como hoje. O link "Voltar" leva para a lista do mês atual na visão escolhida (endereço da T-01), em vez de `/`; sem visão escolhida, "Casal" (resposta 1 do plano). Os campos do formulário não mudam. src/app/page.tsx não muda (AC-14). | src/app/lancamentos/nova-despesa/page.tsx; src/app/lancamentos/nova-receita/page.tsx; src/components/transaction-form.tsx | AC-10, AC-11, AC-12, AC-13, AC-15 | `pnpm typecheck` passa; os testes da T-07 passam | developer |
| T-07 | Testes de fluxo no navegador com os dados da spec: AC-01 a AC-15, um teste por AC, e P1 a P5 do protótipo (ordem, marca da visão atual, posição, sem rótulo, mensagem e destaque somem ao trocar de visão). Mais as respostas do plano: R1 "Voltar" do formulário aberto em "Luana" volta para a lista do mês atual em "Luana"; R2 `?visao=joao` abre em "Casal", marcada, com as linhas de "Casal" e sem mensagem; R3 depois de trocar de "Casal" para "Otto", o "voltar" do navegador não leva para "Casal" da mesma lista. Textos comparados com a spec palavra por palavra. | tests/e2e/person-view.spec.ts (`new`); tests/e2e/helpers.ts (só se faltar um auxiliar) | AC-01 a AC-15 | `pnpm test:e2e` passa | qa |
| T-08 | Regressão: o teste "AC-33 the list offers no Otto/Luana/Casal views and no filters" da 0001 contradiz esta spec; trocar pela checagem do AC-07 desta demanda (só as três visões, nenhum outro filtro, nenhum total), citando a 0006. Rodar a suíte inteira, incluindo tests/e2e/prototype-behaviours.spec.ts e tests/e2e/register.spec.ts (o "Voltar" mudou de destino: ajustar só a checagem do endereço, se algum teste existente a fizer). | tests/e2e/month-list.spec.ts; tests/e2e/register.spec.ts (só se checar o destino do "Voltar") | AC-07 (e os AC-33 a AC-35 da 0001 continuam passando) | `pnpm typecheck`, `pnpm test` e `pnpm test:e2e` passam | qa |

## Cobertura dos AC
| AC | Construído em | Testado em |
|---|---|---|
| AC-01 | T-01, T-03, T-05 | T-02, T-04, T-07 |
| AC-02 | T-01, T-03, T-05 | T-02, T-04, T-07 |
| AC-03 | T-01, T-03, T-05 | T-02, T-04, T-07 |
| AC-04 | T-05 | T-07 |
| AC-05 | T-03 | T-04, T-07 |
| AC-06 | T-05 | T-07 |
| AC-07 | T-01, T-05 | T-02, T-07, T-08 |
| AC-08 | T-03, T-05 | T-04, T-07 |
| AC-09 | T-01, T-05 | T-02, T-07 |
| AC-10 | T-01, T-06 | T-02, T-07 |
| AC-11 | T-01, T-06 | T-02, T-07 |
| AC-12 | T-01, T-06 | T-02, T-07 |
| AC-13 | T-05, T-06 | T-07 |
| AC-14 | T-01, T-05 | T-02, T-07 |
| AC-15 | T-01, T-06 | T-02, T-07 |

## Cobertura das respostas do plano
Não são AC da spec; são comportamentos que a spec não definia, decididos pelo usuário nas respostas ao plano v1. [confirmed] (request.md, "Mensagens posteriores", 2026-11-28)

| Resposta | Comportamento | Construído em | Testado em |
|---|---|---|---|
| R1 | "Voltar" do formulário mantém a visão, no mês atual | T-01, T-06 | T-02, T-07 |
| R2 | `visao` com valor que não existe abre em "Casal", sem mensagem | T-01, T-05 | T-02, T-07 |
| R3 | Trocar de visão não cria passo no histórico do navegador | T-05 | T-07 |

## Protótipo
- prototype/index.html: aprovado sem mudanças no desenho; as cinco sugestões foram confirmadas: P1 controle segmentado com três botões, a visão atual em laranja; P2 ordem "Otto", "Luana", "Casal"; P3 abaixo do título e dos botões "Nova despesa" e "Nova receita", acima da tabela, à esquerda; P4 sem rótulo antes da escolha, título do mês igual em toda visão; P5 trocar de visão depois de registrar tira a mensagem e o destaque. Sem aviso extra na troca para "Casal" (AC-11, AC-12, AC-15). Construídos na T-05 e testados na T-07. [confirmed] (request.md, "Mensagens posteriores", 2026-11-28, respostas ao protótipo e gate do protótipo; handoffs/05-architect.md)

## Riscos
- O teste da 0001 que exige "nenhuma visão" vai falhar assim que a T-05 entrar: a T-08 troca esse teste pela regra nova, sem apagar os outros testes do AC-33. [confirmed] (tests/e2e/month-list.spec.ts, linhas 79 a 88)
- Um lançamento gravado fora da visão não apareceria na lista filtrada, e o destaque de month-list.tsx procura a linha nova entre as linhas mostradas: a T-06 volta em "Casal" nesse caso, e a T-07 cobre AC-11, AC-12 e AC-15. [inferred] (src/components/month-list.tsx, linhas 53 a 55; spec.md, resposta 3)
- Quem abre o formulário direto pelo endereço, sem `visao`, volta em "Casal" depois de gravar e ao usar o "Voltar". A spec não fala desse caminho; é o padrão de AC-09. [inferred] (spec.md, AC-09)
- O "Voltar" deixa de apontar para `/` e passa a apontar para a lista do mês atual (resposta 1 do plano). Hoje `/` leva para essa mesma lista, então o destino visível não muda em "Casal"; um teste existente que confira o endereço exato do "Voltar" precisaria de ajuste (T-08). [inferred] (src/components/transaction-form.tsx, linha 293; src/app/page.tsx)
- Telas futuras que voltam para a lista (navegação entre meses, cancelados, cancelamento, edição) precisam levar `visao` adiante: fica escrito como consequência da 0019. [confirmed] (spec.md, "Fora do escopo")

## Decisões
- 0019-person-view-in-url: a visão escolhida fica no endereço, no parâmetro `visao`; "Casal" é o endereço sem o parâmetro (e também quando o valor não existe); a consulta do mês filtra no servidor; o "Voltar" do formulário leva a visão adiante; trocar de visão substitui o endereço, sem passo no histórico. Em bezalel/decisions/0019-person-view-in-url.md, `accepted` no gate do plano em 2026-11-28.

## Conhecimento a atualizar
- `modules/transactions/status.md`: TRA-R10 de `pending` para `done` (filtro Otto, Luana, Casal na lista do mês, único filtro), com os testes da T-02, T-04, T-07 e T-08; TRA-R09 continua `partial` (sem parcelas, cancelados nem navegação entre meses), com a nota de que a lista já respeita a visão; "O que existe" ganha src/domain/transactions/person-view.ts e o parâmetro `visao`; "Decisões tomadas" ganha a 0019 e as decisões abaixo.
- `bezalel/decisions/`: na entrega, as respostas 1 a 3 da spec viram decisões novas (visão padrão "Casal"; visão mantida ao registrar, recarregar e trocar de mês, e "Casal" ao abrir `/` de novo; troca para "Casal" com a linha nova destacada quando o responsável está fora da visão), como pede a spec. As respostas 1 a 3 do plano ficam registradas na 0019. [confirmed] (spec.md, "Mudanças no conhecimento"; request.md, respostas ao plano v1)

## Fora do plano
- Outros filtros (categoria, tipo, forma de pagamento) e totais por visão na lista. [confirmed] (spec.md, "Fora do escopo"; decisão 0013)
- Visões do painel (módulo dashboard). [confirmed] (spec.md, "Fora do escopo")
- Cancelados, parcelas e navegação entre meses na lista: ainda não existem; quando forem construídos, devem respeitar a visão (consequência da 0019). [confirmed] (spec.md, "Fora do escopo")
- Visão padrão ligada ao usuário com login. [confirmed] (spec.md, "Fora do escopo"; decisão 0001)
- Registrar quem digitou o lançamento. [confirmed] (spec.md, "Fora do escopo"; decisão 0003)

## Respostas do usuário
- 2026-11-28, respostas ao plano v1 (literal, request.md, "Mensagens posteriores"):
  > [teste da Fase 8, respostas simuladas] Aceito as 3 sugestões: 1. Sim, o Voltar mantém a visão. 2. Abre em Casal, sem mensagem. 3. Não cria passo no histórico. Aprovo o plano e a decisão 0019: OK, aprovado. Pode seguir com a construção.
- Aplicado na v2: resposta 1 na T-01, T-06, T-07 e T-08; resposta 2 na T-01, T-02, T-05 e T-07; resposta 3 na T-05 e T-07. A aprovação do plano e da 0019 fica para o gate, registrada por quem conduz o fluxo.

## Perguntas em aberto
- [x] 1. O link "Voltar" do formulário leva hoje para `/`, que abre em "Casal". Ao desistir de registrar, a lista volta na visão escolhida ou em "Casal"? Resposta: "Sim, o Voltar mantém a visão." Volta para a lista do mês atual na visão escolhida (T-06). [confirmed] (request.md, respostas ao plano v1)
- [x] 2. Se o endereço traz um valor de `visao` que não existe (por exemplo `?visao=joao`), o que a lista faz? Resposta: "Abre em Casal, sem mensagem." (T-01, T-05). [confirmed] (request.md, respostas ao plano v1)
- [x] 3. Trocar de visão cria um passo no histórico do navegador? Resposta: "Não cria passo no histórico." (T-05). [confirmed] (request.md, respostas ao plano v1)
- Nenhuma pergunta aberta.
