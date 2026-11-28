---
demand: 0001-register-transaction
modules: [transactions, categories]
updated: 2026-11-27
version: 2
prototype: approved
prototype_approved_on: 2026-11-27
approved: true
approved_on: 2026-11-27
chunks: [transactions-001, transactions-002, transactions-003, categories-001, credit-cards-003]
---

# 0001 · Registrar despesa ou receita com categoria e responsável: plano

## Abordagem
Ainda não existe código: esta demanda cria o projeto Next.js (App Router, TypeScript) com Tailwind e shadcn/ui, o banco PostgreSQL com Drizzle e os testes com Vitest e Playwright, como está em stack.md. Nenhum código existente foi lido, porque não há. [confirmed] (stack.md, "Camadas" e "Comandos": "ainda não há código")

O núcleo são três módulos TypeScript puros, sem tela nem banco: dinheiro (texto em reais ↔ centavos), datas ("hoje" em America/Sao_Paulo, dd/mm/aaaa, limite de 30 dias, intervalo do mês) e validação com o catálogo de mensagens da spec. O formulário e o servidor usam os mesmos módulos. A gravação passa por uma Server Action, que chama uma função de registro do servidor. Essa função valida de novo, checa a VL-11 e o duplicado no banco e grava com o momento do registro. Depois, a tela vai para a lista do mês da data gravada. [confirmed] (spec.md, "Regras de negócio", seção 6.3; decisões 0004, 0005, 0006, 0007; propostas 0016, 0017, 0018)

Rotas propostas: `/` leva à lista do mês atual (horário de Brasília); `/lancamentos/AAAA-MM` é a lista de um mês; `/lancamentos/nova-despesa` e `/lancamentos/nova-receita` são os formulários. [inferred] (do protótipo aprovado: o app abre na lista do mês atual; ações no topo; a spec deixa a navegação para o protótipo)

O projeto Next.js fica na raiz do repositório, ao lado de `bezalel/`, com o código em `src/`, e usa pnpm. O PostgreSQL de desenvolvimento e de testes roda localmente no Docker; o Neon só entra quando houver publicação, que não faz parte desta demanda. Os caminhos abaixo são relativos à raiz do repositório. Todos os arquivos são `new`. [confirmed] (request.md, "Mensagens posteriores", 2026-11-27, respostas ao plano v1, itens 1, 2 e 4)

## Comportamentos do protótipo sem AC
O usuário aprovou o protótipo com cinco comportamentos que nenhum AC cobre e pediu que o plano os cubra "a partir do protótipo", sem mudar a spec. Cada um ganha um id `PB-` para ser construído e testado como um AC. [confirmed] (request.md, "Mensagens posteriores", 2026-11-27, portão do protótipo: "cobrir os cinco comportamentos pelo plano a partir do protótipo")

| Id | Comportamento | Origem |
|---|---|---|
| PB-01 | O app abre na lista do mês atual (horário de Brasília), com "Nova despesa" e "Nova receita" no topo, sem mensagem de sucesso. | protótipo, item 1 |
| PB-02 | Mês sem lançamentos: a tabela mostra só os cabeçalhos, sem texto nenhum. | protótipo, item 2 |
| PB-03 | O link "Voltar" do formulário descarta o que foi digitado, sem gravar nem perguntar, e leva à lista do mês atual. | protótipo, item 4; navegação do protótipo |
| PB-04 | O valor é aceito com ou sem separador de milhar: "1.234,56" e "1234,56" dão 123456 centavos. "R$" é só rótulo, fora do campo. | protótipo, item 7 |
| PB-05 | A mensagem de sucesso fica na lista até o usuário sair da lista ou começar outra ação ("Nova despesa", "Nova receita"). | protótipo, item 9 |
| PB-06 | A linha recém-gravada aparece com fundo levemente laranja. O destaque dura o mesmo tempo da mensagem de sucesso (PB-05). | portão do protótipo: "Pode manter o destaque laranja claro da linha nova"; respostas ao plano v1, item 5 |
| PB-07 | A data é digitada como dd/mm/aaaa; a VL-06 aparece já no navegador. | protótipo, item 6 |
| PB-08 | Rótulos, títulos e botões como no protótipo: "Nova despesa", "Nova receita", "Valor", "Data", "Descrição", "Categoria", "Responsável", "Forma de pagamento", "Observação (opcional)", "Selecione", "Registrar", "Voltar", "Registrar mesmo assim", "Voltar ao formulário", título do mês no formato "Novembro de 2026", colunas Data, Tipo, Descrição, Categoria, Responsável, Valor; receita e despesa se distinguem só pela coluna Tipo; responsável em lista de seleção; a pergunta de duplicado é uma caixa dentro do formulário. | protótipo, itens 3, 5 e 8 |

PB-07 e PB-08 não estão entre os cinco pedidos, mas também são escolhas do protótipo sem AC; entram aqui para não ficarem sem teste. [inferred] (prototype/index.html, itens 3, 5, 6 e 8 marcados `confirmed`)

## Regra definida no plano, sem AC
O usuário definiu, nas respostas ao plano v1, como tratar o valor mal formado. A regra usa uma mensagem que já existe na spec, sem texto novo e sem mudar a spec. [confirmed] (request.md, "Mensagens posteriores", 2026-11-27, respostas ao plano v1, item 3: "Aceite a sugestão de formato. Para valor mal formado use a mensagem que já existe, VL-01 "Informe o valor.", sem texto novo e sem mudar a spec.")

| Id | Regra | Origem |
|---|---|---|
| PL-01 | O campo valor só aceita dígitos, vírgula, ponto e sinal de menos. A vírgula separa os centavos. O ponto só vale como separador de milhar, em grupos de 3 dígitos. Outros caracteres não entram ao digitar. Qualquer outro formato mostra, junto do valor, a mensagem VL-01 "Informe o valor.": letras coladas ou enviadas direto ao servidor, "1.23,45", ou ponto como decimal em "1234.56". Vale no navegador e no servidor. | respostas ao plano v1, item 3 |

## Tarefas
| Id | Tarefa | Arquivos | ACs | Pronto quando | Quem |
|---|---|---|---|---|---|
| T-01 | Criar o projeto na raiz do repositório com pnpm: Next.js com App Router e TypeScript, código em `src/`, Tailwind, shadcn/ui, Drizzle, Vitest e Playwright. Incluir o PostgreSQL local no Docker, com um banco de desenvolvimento e um de testes, este limpo antes de cada rodada. Incluir scripts pnpm de instalar, subir o banco, rodar, migrar e testar, e as variáveis de ambiente de exemplo apontando para o banco local. Sem configuração de publicação. Tarefa base: não tem AC próprio e habilita todos (AC-01 a AC-35, PB-01 a PB-08, PL-01). | `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `components.json`, `drizzle.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `docker-compose.yml`, `.env.example` (todos `new`) | habilita todos | Na máquina local: `pnpm install` instala; o banco sobe no Docker; a página vazia abre; um teste vazio passa no Vitest e no Playwright, contra o banco de testes. | developer |
| T-02 | Esquema e migrations: tabela de categorias com as 16 categorias padrão (códigos, nomes e tipos da tabela 3.2, todas ativas) e tabela de lançamentos com valor em centavos, data, descrição, categoria, responsável, forma de pagamento, observação e momento do registro, com as restrições da proposta 0017. Tarefa base. | `src/db/schema.ts`, `src/db/client.ts`, `drizzle/0000_base.sql`, `drizzle/0001_seed_categories.sql` (todos `new`) | habilita AC-01 a AC-03, AC-05 a AC-07, AC-10, AC-12, AC-20, AC-22, AC-35 | A migration roda num banco vazio e deixa as 16 categorias; o banco recusa valor 0 e categoria inexistente. | developer |
| T-03 | Testes do esquema: 16 categorias, 12 de despesa e 4 de receita, nomes e códigos como em categories-001; recusas do banco. | `tests/integration/schema.test.ts` (`new`) | AC-07 | Testes passam. | qa |
| T-04 | Módulo de dinheiro: ler o texto do valor no formato do PL-01 (com ou sem separador de milhar, vírgula decimal, sinal de menos) e devolver centavos ou o erro VL-01, VL-02, VL-03 ou VL-04, sem nunca arredondar. Valor vazio e valor mal formado dão VL-01. Formatar centavos como "R$ 1.234,56". | `src/lib/money.ts` (`new`) | AC-01, AC-03, AC-08, AC-09, AC-10, AC-11, AC-12, AC-33; PB-04, PL-01 | Funções exportadas e cobertas por T-05. | developer |
| T-05 | Testes do dinheiro: cada exemplo dos ACs de valor, "1.234,56" e "1234,56" → 123456, "8.500,00" → 850000, "0,01" → 1, "10,555" recusado sem arredondar, "1.000.000,00" → 100000000, "1.000.000,01" recusado; formato de 123456. Do PL-01: "abc", "12a", "1.23,45", "1234.56", "1.2345,00" e "1,234,56" dão VL-01, e nenhum deles vira centavos. | `tests/unit/money.test.ts` (`new`) | AC-01, AC-03, AC-08 a AC-12, AC-33; PB-04, PL-01 | Testes passam. | qa |
| T-06 | Módulo de datas: "hoje" em America/Sao_Paulo a partir de um instante dado, sem depender do fuso do navegador ou do servidor; ler dd/mm/aaaa e recusar datas inexistentes; limite de hoje + 30 dias; primeiro e último dia de um mês; nome do mês em português. | `src/lib/dates.ts` (`new`) | AC-04, AC-13, AC-14, AC-15, AC-16, AC-30, AC-34; PB-01, PB-07 | Funções exportadas e cobertas por T-07. | developer |
| T-07 | Testes das datas: 28/11/2026 02:30 UTC → hoje 27/11/2026; 27/12/2026 aceita e 28/12/2026 recusada nesse instante; 31/02/2026 inválida; vazia; 15/03/2010 aceita; intervalo de novembro de 2026 e de março de 2010. | `tests/unit/dates.test.ts` (`new`) | AC-04, AC-13 a AC-16, AC-30, AC-34; PB-07 | Testes passam, com o processo de teste em fuso UTC e em outro fuso. | qa |
| T-08 | Catálogo de mensagens e módulo de validação comum (proposta 0018): os textos de sucesso, duplicado, VL-01 a VL-12 e as duas mensagens sem código de "Mensagens e textos", copiados literalmente; regras de valor, data, descrição (sem os espaços das pontas, 3 a 120), categoria vazia, forma vazia na despesa, responsável vazio, observação até 500; todos os erros de uma vez, por campo. | `src/domain/transactions/messages.ts`, `src/domain/transactions/validate.ts` (`new`) | AC-08, AC-09, AC-11, AC-12, AC-13, AC-14, AC-15, AC-17, AC-18, AC-19, AC-21, AC-23, AC-24, AC-25, AC-26, AC-31 | Funções exportadas e cobertas por T-09. | developer |
| T-09 | Testes da validação: cada AC de validação com o texto exato da mensagem; o conjunto do AC-25 devolve as quatro mensagens juntas; o conjunto do AC-26 devolve as duas; espaços do AC-31; 120 e 121 caracteres; 500 e 501 caracteres. Um teste compara o catálogo, texto por texto, com a tabela "Mensagens e textos" da spec. | `tests/unit/validate.test.ts` (`new`) | AC-08, AC-09, AC-11 a AC-15, AC-17 a AC-19, AC-21, AC-23 a AC-26, AC-31 | Testes passam. | qa |
| T-10 | Regra de duplicado: mesmo valor, data, descrição e responsável, com a descrição sem espaços nas pontas e sem diferença de maiúsculas (decisão 0006), e diferença menor que 2 minutos entre os momentos de registro (proposta 0016). | `src/domain/transactions/duplicate.ts` (`new`) | AC-27, AC-29, AC-32 | Função exportada e coberta por T-11. | developer |
| T-11 | Testes do duplicado: 1:59 é duplicado, 2:01 não é, 2:00 não é; responsável diferente não é; "padaria " e "  PADARIA" são; "Padaria Central" não é. | `tests/unit/duplicate.test.ts` (`new`) | AC-27, AC-29, AC-32 | Testes passam. | qa |
| T-12 | Função de registro no servidor e Server Action: recebe os dados e o instante atual; roda a validação comum (T-08) com "hoje" de Brasília calculado no servidor; checa a VL-11 pelo tipo da categoria no banco; tira a forma de pagamento da receita; sem a confirmação do usuário, procura duplicado e devolve a pergunta sem gravar; com a confirmação, grava. Grava a descrição sem os espaços das pontas e o momento do registro do relógio do servidor. Devolve os erros por campo, a pergunta de duplicado ou o lançamento gravado com o seu mês. | `src/server/transactions/register.ts`, `src/app/lancamentos/actions.ts` (`new`) | AC-01, AC-02, AC-03, AC-10, AC-12, AC-15, AC-16, AC-20, AC-22, AC-23, AC-24, AC-26, AC-27, AC-28, AC-29, AC-30, AC-31, AC-32, AC-34; PL-01 | Função coberta por T-13; a Server Action só repassa para ela. | developer |
| T-13 | Testes de integração da função de registro, com o banco de testes do Docker e instante fixado ("requisição enviada direto ao servidor"): valores gravados do AC-01 e do AC-03; dinheiro e débito; 0,01 e 1.000.000,00; VL-11 com receita e DES-ALI; receita com "Pix" gravada sem forma; sem responsável; observação de 500 gravada completa; AC-26 com as duas mensagens; AC-30 às 28/11/2026 02:30 UTC; " Padaria " gravada "Padaria" e "Mercado  da semana" intacta; duplicado às 10:01:59 sem gravar e gravado com confirmação; 10:02:01 e responsável Luana gravados direto; AC-32; sem confirmação nada é gravado (AC-28); mês devolvido para 15/03/2010; valor "1234.56" enviado direto ao servidor é recusado com "Informe o valor." e nada é gravado (PL-01). | `tests/integration/register.test.ts` (`new`) | AC-01, AC-02, AC-03, AC-10, AC-12, AC-15, AC-16, AC-20, AC-22, AC-23, AC-24, AC-26, AC-27, AC-28, AC-29, AC-30, AC-31, AC-32, AC-34; PL-01 | Testes passam. | qa |
| T-14 | Consultas do servidor: categorias ativas de um tipo, na ordem da tabela 3.2; lançamentos de um mês, ordenados pela data mais recente e, na mesma data, pelo momento do registro mais recente (decisão 0007, proposta 0016). | `src/server/categories/list-active-by-type.ts`, `src/server/transactions/list-month.ts` (`new`) | AC-07, AC-33, AC-34, AC-35 | Funções cobertas por T-15. | developer |
| T-15 | Testes de integração das consultas: 12 e 4 categorias com os nomes do AC-07; lista de novembro de 2026 do AC-33 (sem "Salário de outubro"); março de 2010 sem novembro de 2026 (AC-34); ordem exata do AC-35; mês vazio devolve lista vazia. | `tests/integration/queries.test.ts` (`new`) | AC-07, AC-33, AC-34, AC-35; PB-02 | Testes passam. | qa |
| T-16 | Tema e casca da aplicação: visual minimalista preto e laranja com Tailwind e shadcn/ui, a partir das cores do protótipo; componentes de botão, campo, lista de seleção, área de texto e tabela. Tarefa base. | `src/app/layout.tsx`, `src/app/globals.css`, `src/components/ui/*` (gerados pelo shadcn/ui) (todos `new`) | habilita AC-25, AC-33; PB-06, PB-08 | As telas de T-17 e T-18 usam só esses componentes; sem cor fora do tema. | developer |
| T-17 | Lista do mês: `/` vai para o mês atual de Brasília; `/lancamentos/AAAA-MM` mostra o título do mês, "Nova despesa" e "Nova receita" no topo e a tabela com data, tipo, descrição, categoria, responsável e valor, na ordem de T-14, sem visões Otto/Luana/Casal e sem filtros. Mês vazio mostra só os cabeçalhos. Depois de gravar, mostra "Despesa registrada." ou "Receita registrada." e destaca a linha nova; a mensagem e o destaque somem ao sair da lista ou começar outra ação. | `src/app/page.tsx`, `src/app/lancamentos/[mes]/page.tsx`, `src/components/month-list.tsx` (todos `new`) | AC-01, AC-03, AC-33, AC-34, AC-35; PB-01, PB-02, PB-05, PB-06, PB-08 | Telas iguais ao protótipo aprovado, blocos 1 e 6; coberta por T-22 e T-23. | developer |
| T-18 | Formulário de nova despesa e de nova receita: campos e opções da spec (categoria filtrada pelo tipo; responsável vazio com Otto e Luana; forma só na despesa, com Dinheiro, Débito e Pix); data padrão de hoje em Brasília calculada pelo módulo de datas no navegador; valor com "R$" só como rótulo; validação comum no navegador antes de enviar; erros do navegador e do servidor junto de cada campo, todos de uma vez, sem janela separada, mantendo os dados; caixa de duplicado dentro do formulário com "Registrar mesmo assim" e "Voltar ao formulário"; "Voltar" descarta e leva à lista do mês atual; ao gravar, vai para a lista do mês da data gravada. | `src/app/lancamentos/nova-despesa/page.tsx`, `src/app/lancamentos/nova-receita/page.tsx`, `src/components/transaction-form.tsx` (todos `new`) | AC-01 a AC-09, AC-11, AC-12, AC-13, AC-14, AC-15, AC-17, AC-18, AC-19, AC-21, AC-23, AC-24, AC-25, AC-27, AC-28, AC-30, AC-31, AC-32; PB-03, PB-04, PB-07, PB-08, PL-01 | Telas iguais ao protótipo aprovado, blocos 2 a 5; coberta por T-19 a T-21 e T-23. | developer |
| T-19 | Testes de fluxo, caminho feliz e opções: AC-01, AC-02, AC-03 (sem campo de forma), AC-04 (data padrão com o relógio do navegador fixado), AC-05, AC-06, AC-07 nas telas, AC-16 e AC-34 (lista de março de 2010). | `tests/e2e/register.spec.ts` (`new`) | AC-01 a AC-07, AC-16, AC-34 | Testes passam no Playwright. | qa |
| T-20 | Testes de fluxo, validações no navegador: cada mensagem junto do campo; AC-25 com as quatro mensagens e os dados mantidos, sem janela; AC-15 com hoje + 30 e + 31 dias; AC-30 com o navegador em UTC e o relógio do navegador em 28/11/2026 02:30 UTC (data padrão 27/11/2026 e mensagem da VL-07 para 28/12/2026); AC-31; AC-24 com 501 caracteres. | `tests/e2e/validation.spec.ts` (`new`) | AC-08, AC-09, AC-11 a AC-15, AC-17 a AC-19, AC-21, AC-23 a AC-25, AC-30, AC-31 | Testes passam no Playwright. | qa |
| T-21 | Testes de fluxo, duplicado: gravar e repetir na hora mostra o texto do RL-12 na caixa do formulário; "Registrar mesmo assim" grava e mostra "Despesa registrada."; "Voltar ao formulário" não grava e mantém os dados; com responsável Luana grava direto; "padaria " mostra a pergunta. Os limites de tempo (1:59, 2:01) ficam em T-13. | `tests/e2e/duplicate.spec.ts` (`new`) | AC-27, AC-28, AC-29, AC-32 | Testes passam no Playwright. | qa |
| T-22 | Testes de fluxo, lista do mês: com lançamentos e momentos de registro postos direto no banco de teste, a lista mostra as linhas e a ordem do AC-33 e do AC-35, as colunas e o valor "R$ 1.234,56", sem visões nem filtros. | `tests/e2e/month-list.spec.ts` (`new`) | AC-33, AC-35 | Testes passam no Playwright. | qa |
| T-23 | Testes de fluxo dos comportamentos do protótipo: abrir `/` cai na lista do mês atual sem mensagem (PB-01); mês vazio só com cabeçalhos e nenhum texto na tabela (PB-02); "Voltar" com campos preenchidos não grava e a lista não muda (PB-03); "1234,56" e "1.234,56" gravam R$ 1.234,56 (PB-04); "1.23,45" e "1234.56" mostram "Informe o valor." junto do valor, sem enviar, e letras não entram no campo (PL-01); a mensagem de sucesso continua após interagir na lista e some ao clicar "Nova despesa" e ao voltar (PB-05); a linha nova tem o destaque e as outras não (PB-06); data digitada 31/02/2026 mostra "Data inválida." sem enviar (PB-07); rótulos e botões do PB-08. | `tests/e2e/prototype-behaviours.spec.ts` (`new`) | nenhum AC; PB-01 a PB-08, PL-01 | Testes passam no Playwright. | qa |

## Cobertura dos ACs
| AC | Construído em | Testado em |
|---|---|---|
| AC-01 | T-02, T-04, T-12, T-17, T-18 | T-05, T-13, T-19 |
| AC-02 | T-12, T-18 | T-13, T-19 |
| AC-03 | T-04, T-12, T-17, T-18 | T-05, T-13, T-19 |
| AC-04 | T-06, T-18 | T-07, T-19 |
| AC-05 | T-02, T-18 | T-19 |
| AC-06 | T-02, T-18 | T-19 |
| AC-07 | T-02, T-14, T-18 | T-03, T-15, T-19 |
| AC-08 | T-04, T-08, T-18 | T-05, T-09, T-20 |
| AC-09 | T-04, T-08, T-18 | T-05, T-09, T-20 |
| AC-10 | T-04, T-12 | T-05, T-13 |
| AC-11 | T-04, T-08, T-18 | T-05, T-09, T-20 |
| AC-12 | T-04, T-08, T-12, T-18 | T-05, T-09, T-13, T-20 |
| AC-13 | T-06, T-08, T-18 | T-07, T-09, T-20 |
| AC-14 | T-06, T-08, T-18 | T-07, T-09, T-20 |
| AC-15 | T-06, T-08, T-12, T-18 | T-07, T-09, T-13, T-20 |
| AC-16 | T-06, T-12 | T-07, T-13, T-19 |
| AC-17 | T-08, T-18 | T-09, T-20 |
| AC-18 | T-08, T-18 | T-09, T-20 |
| AC-19 | T-08, T-18 | T-09, T-20 |
| AC-20 | T-12 | T-13 |
| AC-21 | T-08, T-18 | T-09, T-20 |
| AC-22 | T-12 | T-13 |
| AC-23 | T-08, T-12, T-18 | T-09, T-13, T-20 |
| AC-24 | T-08, T-12, T-18 | T-09, T-13, T-20 |
| AC-25 | T-08, T-18 | T-09, T-20 |
| AC-26 | T-08, T-12 | T-09, T-13 |
| AC-27 | T-10, T-12, T-18 | T-11, T-13, T-21 |
| AC-28 | T-12, T-18 | T-13, T-21 |
| AC-29 | T-10, T-12 | T-11, T-13, T-21 |
| AC-30 | T-06, T-12, T-18 | T-07, T-13, T-20 |
| AC-31 | T-08, T-12, T-18 | T-09, T-13, T-20 |
| AC-32 | T-10, T-12, T-18 | T-11, T-13, T-21 |
| AC-33 | T-04, T-14, T-17 | T-05, T-15, T-22 |
| AC-34 | T-06, T-12, T-14, T-17 | T-07, T-13, T-15, T-19 |
| AC-35 | T-02, T-14, T-17 | T-15, T-22 |

## Cobertura dos comportamentos do protótipo e da regra do plano
| Id | Construído em | Testado em |
|---|---|---|
| PB-01 | T-06, T-17 | T-23 |
| PB-02 | T-17 | T-15, T-23 |
| PB-03 | T-18 | T-23 |
| PB-04 | T-04, T-18 | T-05, T-23 |
| PB-05 | T-17 | T-23 |
| PB-06 | T-16, T-17 | T-23 |
| PB-07 | T-06, T-18 | T-07, T-23 |
| PB-08 | T-16, T-17, T-18 | T-23 |
| PL-01 | T-04, T-12, T-18 | T-05, T-13, T-23 |

## Protótipo
- [prototype/index.html](prototype/index.html), aprovado em 2026-11-27: telas Entrada, formulários de despesa e de receita, erros, pergunta de duplicado e lista do mês, com as respostas 1 a 9 aplicadas e o destaque laranja claro da linha nova mantido. [confirmed] (request.md, "Mensagens posteriores", 2026-11-27, respostas ao protótipo e portão do protótipo)
- O registro dessas respostas e da aprovação diz "[teste da Fase 6, respostas do usuário simuladas pelo assistente]" e "[teste da Fase 6, resposta simulada]". Ver "Riscos". [confirmed] (request.md, linhas 51 e 53)

## Riscos
- **Respostas e aprovação simuladas:** as respostas ao protótipo, a aprovação do protótipo e as respostas ao plano v1 estão marcadas como simuladas ("[teste da Fase 6, respostas simuladas]"). O plano segue essas respostas como estão, mas o portão do plano precisa do OK do próprio usuário. O OK vale também para os PB-01 a PB-08 e o PL-01. [confirmed] (request.md, "Mensagens posteriores"; handoffs/06-architect.md, "Riscos")
- **Sem login numa URL pública:** a entrega fica só na máquina do usuário. Nenhuma tarefa configura Vercel nem Neon. Publicar exige antes o módulo auth, porque stack.md diz que uma URL pública exige login. [confirmed] (respostas ao plano v1, item 4; stack.md, "Autenticação"; decisions/0001-no-login-manual-responsible.md, "Consequências")
- **VL-01 com dois sentidos:** "Informe o valor." passa a aparecer para valor vazio (AC-08) e para valor mal formado (PL-01). A spec não muda, e nenhum AC fica em conflito, porque a spec não dizia nada sobre valor mal formado. [confirmed] (respostas ao plano v1, item 3; spec.md, AC-08)
- **Docker na máquina local:** os testes e o desenvolvimento dependem do Docker instalado e rodando. O T-01 só fica pronto quando o banco sobe pelo script pnpm. [inferred] (de respostas ao plano v1, item 2)
- **Hora nos testes:** os exemplos usam 27/11/2026 e horários exatos. As datas fixas e os limites de tempo ficam nos testes de unidade e de integração, com o instante passado como parâmetro (proposta 0016). Nos testes de fluxo, usam-se datas relativas a hoje e o relógio do navegador fixado. Assim o código de produção não precisa de gancho de teste. [inferred] (de AC-15, AC-27, AC-29, AC-30)
- **Exatamente 2 minutos:** o RL-12 diz "menos de 2 minutos", então 2:00 não é duplicado; T-11 testa esse ponto. [inferred] (de RL-12, transactions-002)
- **Recarregar a página:** a mensagem de sucesso e o destaque continuam ao recarregar a lista, porque recarregar não é sair da lista nem outra ação. [inferred] (do protótipo, item 9; respostas ao plano v1, item 5)

## Decisões
- **Já aceitas, seguidas pelo plano e não reescritas:** 0001 (sem login, responsável vazio; já registra o desvio "sem controle de acesso"), 0003 (quem digitou não é gravado), 0004 (fuso de Brasília), 0005 (espaços das pontas da descrição), 0006 (duplicado ignora espaços e maiúsculas) e 0007 (ordem da lista). Uma decisão aceita não se edita, e um rascunho repetido criaria duas versões da mesma escolha. [confirmed] (bezalel/decisions/, `status: accepted`; modules/transactions/status.md, "Decisões tomadas")
- **Lista simples do mês:** não vira decisão. Na demanda 0004, o usuário classificou "lista simples do mês na 0001" como decisão só de escopo, sem arquivo próprio ("Mantém as 15"). Fica em "Fora do plano". [confirmed] (work/0004-record-transactions-decisions/spec.md, linha 25)
- **Propostas, para aceitar no portão do plano:** o usuário respondeu "6. Sim, aceito 0016 a 0018 e confirmo os pedidos anteriores cobertos." (respostas ao plano v1). Os três arquivos continuam `status: proposed`, com a citação "pending: plan gate". O coordenador os aceita no portão do plano.
  - [0016-registered-at-single-field](../../decisions/0016-registered-at-single-field.md): um único momento do registro, gravado pelo servidor, usado pelo RL-12 e pela ordem da lista (o "campo compartilhado" pedido pela 0007).
  - [0017-transactions-categories-base-schema](../../decisions/0017-transactions-categories-base-schema.md): tabelas de categorias (código do manual como chave, 16 por migration) e de lançamentos (centavos inteiros, responsável Otto/Luana fixo, sem conta).
  - [0018-shared-validation-module](../../decisions/0018-shared-validation-module.md): validação num módulo comum ao navegador e ao servidor, catálogo único de mensagens, Server Action que chama uma função de registro, sem biblioteca nova.

## Conhecimento a atualizar
Só listado; nada é editado agora.
- `knowledge/modules/transactions/status.md`:
  - TRA-R01 parcial: despesa em dinheiro, débito ou Pix; sem cartão nem parcelas.
  - TRA-R02, TRA-R04, TRA-R06 e TRA-R07 feitos.
  - TRA-R03 parcial: data de hoje sim, responsável vazio sem login; sem parcelas.
  - TRA-R05 parcial: VL-01 a VL-12 e as duas mensagens do usuário; sem VL-13 a VL-17.
  - TRA-R09 parcial: lista simples do mês, sem parcelas, cancelados nem navegação.
  - "O que existe", estado do módulo e decisões 0016 a 0018.
- `knowledge/modules/categories/`: o módulo não tem `status.md`; registrar que as 16 categorias padrão existem, ativas, sem cadastro.
- `stack.md`, "Comandos": instalar, subir o banco, rodar e testar com pnpm, que deixam de ser `gap`.
- `stack.md`, "Banco de dados": PostgreSQL local no Docker para desenvolvimento e testes; Neon só quando publicar. [confirmed] (respostas ao plano v1, item 2)
- `knowledge/modules/transactions/prd.md`, TRA-R05: valor mal formado mostra VL-01 (PL-01), se o usuário quiser a regra no PRD.

## Fora do plano
- Cartão de crédito, parcelas, VL-13 a VL-16 e TRA-R08: vão para a 0002-card-expense-installments. [confirmed] (spec.md, "Fora do escopo")
- VC-01 a VC-05, VL-17 e TRA-R14. [confirmed] (spec.md, "Fora do escopo")
- Login e autenticação; guardar quem digitou. [confirmed] (spec.md, "Fora do escopo"; decisões 0001 e 0003)
- Visões Otto/Luana/Casal, filtros e navegação entre meses (TRA-R09 completo, TRA-R10). [confirmed] (spec.md, "Fora do escopo")
- Editar, cancelar, ajuste e "Repetir do mês anterior". [confirmed] (spec.md, "Fora do escopo")
- Cadastro, edição e desativação de categorias. [confirmed] (spec.md, "Fora do escopo")
- Publicar na Vercel e usar o Neon: a entrega fica só na máquina do usuário até existir login. [confirmed] (respostas ao plano v1, itens 2 e 4)

## Respostas do usuário
- 2026-11-27 · Perguntas 1 a 6 do plano v1 (pasta e gerenciador, banco dos testes, valor mal formado, publicação, duração do destaque, decisões) → "[teste da Fase 6, respostas simuladas] 1. Next.js na raiz do repositório, ao lado de bezalel/, com src/, e pnpm. 2. Postgres local no Docker, para desenvolvimento e testes; Neon só quando publicar. 3. Aceite a sugestão de formato. Para valor mal formado use a mensagem que já existe, VL-01 "Informe o valor.", sem texto novo e sem mudar a spec. 4. Sim, só na minha máquina por enquanto. 5. Sim, mesmo tempo da mensagem de sucesso. 6. Sim, aceito 0016 a 0018 e confirmo os pedidos anteriores cobertos." (request.md, "Mensagens posteriores")

## Perguntas em aberto
- [x] 1. Onde fica o código e qual gerenciador de pacotes usar? → respondida em 2026-11-27: Next.js na raiz do repositório, com `src/`, e pnpm (Abordagem, T-01)
- [x] 2. Qual banco usar nos testes de integração e de fluxo? → respondida em 2026-11-27: PostgreSQL local no Docker, para desenvolvimento e testes; Neon só quando publicar (T-01, T-13, T-15, T-19 a T-23)
- [x] 3. Como tratar um valor mal formado? → respondida em 2026-11-27: sugestão de formato aceita; valor mal formado mostra VL-01 "Informe o valor.", sem texto novo e sem mudar a spec (PL-01; T-04, T-05, T-12, T-13, T-18, T-23)
- [x] 4. Esta entrega fica só na máquina local? → respondida em 2026-11-27: sim (Fora do plano)
- [x] 5. Até quando dura o destaque laranja da linha nova? → respondida em 2026-11-27: o mesmo tempo da mensagem de sucesso (PB-06, T-17, T-23)
- [x] 6. Aceita as propostas 0016 a 0018 e confirma os pedidos anteriores cobertos? → respondida em 2026-11-27: sim às duas; os arquivos continuam `proposed` até o portão do plano (Decisões)
