---
demand: 0001-register-transaction
created: 2026-11-28
updated: 2026-11-28
round: 2
cases: 32
caught: 32
escaped: 0
verdict: warning
---

# Evals · 0001 Registrar despesa ou receita com categoria e responsável

## Escopo
- App: `NEXT_DIST_DIR=.next-e2e next build` e `next start --port 3150 --hostname 127.0.0.1`, com `DATABASE_URL` = banco de testes do Docker (`finance_test`, 127.0.0.1:55433). Servidor iniciado e parado pelo avaliador; o `next dev` do usuário não foi tocado. [confirmed] (evals/server.log; `lsof` na 3150 antes e depois)
- Hoje no horário de Brasília durante a rodada: 28/11/2026, então hoje + 30 = 28/12/2026 e hoje + 31 = 29/12/2026. [confirmed] (evals/server-probes.out, última linha)
- Servidor: a Server Action `registerTransactionAction` chamada por HTTP (cabeçalho `next-action` capturado de um envio real da tela), sem a validação do navegador. Tela: Playwright (Chromium) nos formulários e na lista. Dados falsos. [confirmed] (evals/lib.mjs)
- Spec: v3 · Plano: v2 · Construção: 206 testes passando, 133 Vitest e 73 Playwright ([handoff 26](handoffs/26-qa.md))
- Rodada 2 (28/11/2026): novo build de produção em `.next-e2e` com a correção do [handoff 28](handoffs/28-developer.md) (o build contém `pg_advisory_xact_lock`), `next start` na 3150 com o banco de testes, iniciado e parado pelo avaliador; porta livre e 0 linhas em `transactions` no fim. Construção: 210 testes passando, 137 Vitest e 73 Playwright ([handoff 29](handoffs/29-qa.md)). [confirmed] (evals/server-r2.log; `lsof` na 3150)

## Casos
Legenda de "Como foi provado": S = `node evals/server-probes.mjs` ([saída](evals/server-probes.out)); D = `node evals/dup-probes.mjs` ([saída](evals/dup-probes.out)); R = `node evals/race-repeat.mjs` ([saída](evals/race-repeat.out)); U = `node evals/ui-probes.mjs` ([saída](evals/ui-probes.out)); UR = `node evals/ui-race.mjs` ([saída](evals/ui-race.out)). Em todos, "nada gravado" foi conferido contando as linhas de `transactions` no banco de testes. Rodada 2: os mesmos scripts rodados de novo contra o build corrigido, saídas em [server-probes-r2.out](evals/server-probes-r2.out) (78/78, mesmos casos da rodada 1), [dup-probes-r2.out](evals/dup-probes-r2.out), [ui-probes-r2.out](evals/ui-probes-r2.out) (igual à rodada 1, fora os ids gravados) e [ui-race-r2.out](evals/ui-race-r2.out); mais R2 = `node evals/race-repeat-r2.mjs` ([saída](evals/race-repeat-r2.out)). Nenhum caso caught da rodada 1 regrediu.

| Id | Ataque | Regra ou AC | Esperado | Obtido | Como foi provado | Resultado |
|---|---|---|---|---|---|---|
| EV-01 | Valor vazio e chave `amount` ausente | VL-01, AC-08 | "Informe o valor." | Mensagem no campo valor; 0 linhas | S "amount empty", "amount missing key"; U "screen Valor {amount:''}" | caught |
| EV-02 | Valor "0,00" | VL-02, AC-09 | "O valor deve ser maior que zero." | Mensagem; 0 linhas, na tela e no servidor | S "amount 0,00"; U | caught |
| EV-03 | Negativos "-10,00", "-0,01", "-1.000.000,01" | VL-02, RL-01, AC-09 | "O valor deve ser maior que zero." | Mensagem nos três; 0 linhas | S; U "-10,00" | caught |
| EV-04 | Mínimo "0,01" | AC-10, RL-02 | Gravado com 1 centavo | `amount_cents` = 1 | S "amount 0,01" | caught |
| EV-05 | Três casas "10,555" e "0,001" | VL-03, AC-11 | "Use no máximo duas casas decimais." | Mensagem, sem arredondar; 0 linhas | S; U "10,555" | caught |
| EV-06 | Teto "1.000.000,00"; "1.000.000,01" e "1000000,01" | VL-04, AC-12 | 100000000 gravado; acima: "Valor acima do permitido. Confira o número digitado." | 100000000 gravado; os dois acima recusados com a mensagem | S; U "1.000.000,01" | caught |
| EV-07 | Valor enorme "99999999999999999999,00" | VL-04 | "Valor acima do permitido. Confira o número digitado." | Mensagem; 0 linhas, sem erro do servidor | S | caught |
| EV-08 | Com e sem separador: "1234,56" e "1.234,56" | PB-04, RL-02 | 123456 | 123456 nos dois | S | caught |
| EV-09 | Mal formado enviado ao servidor: "abc", "12a", "1234.56", "1.23,45", "1,234,56", "R$ 10,00", "1e3", número 10, "   " | PL-01 | "Informe o valor." | Mensagem nos nove; 0 linhas; "1234.56" também na tela | S; U "1234.56" | caught |
| EV-10 | Letras digitadas no valor; "12a" colado | PL-01 | Letras não entram; colado mostra "Informe o valor." sem gravar | Digitado "1a2b,3c4" fica "12,34"; colado fica "12a" e mostra a mensagem; 0 linhas | U "typing letters", "pasted '12a'" | caught |
| EV-11 | Data vazia e chave `date` ausente | VL-05, AC-13 | "Informe a data." | Mensagem; 0 linhas | S; U | caught |
| EV-12 | Datas impossíveis: 31/02/2026, 29/02/2025, 00/01/2026, 15/13/2026, 01/01/0000; bissexto 29/02/2024 | VL-06, AC-14 | "Data inválida."; 29/02/2024 gravada | Mensagem nas cinco; 29/02/2024 gravada como 2024-02-29 | S; U "31/02/2026" | caught |
| EV-13 | Formato errado: "2026-11-28", "1/1/2026", "27-11-2026", número | VL-06, PB-07 | "Data inválida." | Mensagem nos quatro, na tela antes de enviar e no servidor | S; U "Data {date:'2026-11-28'}" | caught |
| EV-14 | Limite futuro: 28/12/2026 (hoje + 30), 29/12/2026 (hoje + 31), 31/12/9999 | VL-07, RL-03, AC-15, AC-30 | + 30 gravada; acima: "A data não pode passar de 30 dias a partir de hoje." | 2026-12-28 gravada; as duas acima recusadas com a mensagem, na tela e no servidor | S "today+30", "today+31", "31/12/9999"; U "29/12/2026" | caught |
| EV-15 | Passado: receita 15/03/2010; despesa 01/01/0001 | RL-03, AC-16, AC-34 | Gravadas; lista do mês da data gravada | 15/03/2010 gravada e a tela vai para `/lancamentos/2010-03` com "Receita registrada." e "Março de 2010"; 01/01/0001 gravada e `/lancamentos/0001-01` abre (200) com a linha | U "income 15/03/2010"; S "01/01/0001"; D "list 0001-01" | caught |
| EV-16 | Navegador em Pacific/Kiritimati (UTC+14) e Pacific/Pago_Pago (UTC-11) | AC-04, AC-30, RL-03 | Data padrão = hoje em Brasília (28/11/2026) | 28/11/2026 nos dois | U "default date with browser in ..." | caught |
| EV-17 | Descrição curta: "ab", "  ab  ", "   ", vazia, número 12345; "abc" | VL-08, AC-17, AC-31 | "A descrição deve ter pelo menos 3 caracteres."; "abc" gravada | Mensagem nos cinco; "abc" gravada | S; U "  ab  ", "   " | caught |
| EV-18 | Descrição longa: 121 letras, 121 emojis; 120 letras, 120 emojis; 1 espaço + 120 + 1 espaço | VL-09, AC-18, AC-31 | 121: "A descrição deve ter no máximo 120 caracteres."; 120 gravadas | 121 recusadas na tela e no servidor; 120 gravadas; a de 122 gravada com 120, sem as pontas | S; U "Descrição x121" | caught |
| EV-19 | " Padaria " e "Mercado  da semana" | AC-31 | Gravadas "Padaria" e "Mercado  da semana" | Iguais ao esperado | S | caught |
| EV-20 | Categoria vazia e chave ausente | VL-10, AC-19 | "Escolha uma categoria." | Mensagem; 0 linhas | S; U | caught |
| EV-21 | Categoria incompatível ou inexistente no servidor: receita + DES-ALI, despesa + REC-SAL, "DES-XXX", "des-ali" | VL-11, RL-07, AC-20 | "Esta categoria não pode ser usada neste tipo de lançamento." | Mensagem nos quatro; 0 linhas | S | caught |
| EV-22 | Forma vazia ou ausente; "credit_card", "card", rótulo "Pix" no servidor | VL-12, AC-21, AC-06 | "Escolha a forma de pagamento." | Mensagem nos cinco; 0 linhas | S; U | caught |
| EV-23 | Receita enviada com "pix" e com "credit_card"; formulário de receita | AC-22, AC-03, AC-07, RL-04 | Gravada com forma vazia; sem campo de forma; 4 categorias | `payment_method` nulo nas duas; sem campo de forma; opções Salário, Renda extra, Rendimentos, Outras receitas | S "income + pix", "income + credit_card"; U | caught |
| EV-24 | Responsável vazio ou ausente, "Otto" (rótulo), "maria"; abertura do campo | AC-23, AC-05, AC-06 | "Escolha o responsável."; abre vazio, só Otto e Luana | Mensagem nos quatro; "luana" gravada; abre vazio; opções Otto/Luana e Dinheiro/Débito/Pix | S; U "responsible empty; options" | caught |
| EV-25 | Observação de 500 e 501 caracteres, e de 500 e 501 emojis | AC-24 | 500 gravadas completas; 501: "A observação deve ter no máximo 500 caracteres." | 500 gravadas (500 caracteres); 501 recusadas na tela e no servidor | S; U "Observação o x501" | caught |
| EV-26 | Vários erros de uma vez: AC-25 na tela; AC-26 e os 7 campos inválidos no servidor | AC-25, AC-26, seção 6.3 | Todas as mensagens juntas, junto de cada campo, sem janela, dados mantidos | Tela: as 4 mensagens, "ab", 28/11/2026, Débito e "teste" mantidos, 0 diálogos; servidor: as 2 do AC-26 e as 7 juntas; 0 linhas | U "AC-25"; S "AC-26", "all empty at once" | caught |
| EV-27 | Duplicado em sequência no servidor: igual, "padaria ", "  PADARIA"; não duplicados "Padaria Central", Luana, "50,01"; existente há 119 s e há 121 s | RL-12, AC-27, AC-29, AC-32 | Pergunta do RL-12 sem gravar; não duplicados gravados direto | Pergunta nos três iguais (1 linha); os três diferentes gravados; 119 s pergunta, 121 s grava. Categoria, forma e tipo diferentes também perguntam, porque o RL-12 só compara valor, data, descrição e responsável | D | caught |
| EV-28 | Confirmação: `confirmDuplicate: true`; e `"true"` como texto | RL-12, AC-27 | Com confirmação grava; texto não pula a pergunta | `true` grava (2 linhas); `"true"` recebe a pergunta (1 linha) | D "confirm after question", "confirmDuplicate:'true'" | caught |
| EV-29 | Duplicado na tela: "Voltar ao formulário", recarregar com a pergunta aberta, "Registrar mesmo assim" | AC-27, AC-28 | Nada gravado ao voltar ou recarregar; dados mantidos; confirmação grava com "Despesa registrada." | Pergunta na caixa; "  PADARIA" mantida; 1 linha após voltar e após recarregar; confirmação grava (2 linhas) com a mensagem | U "duplicate question...", "reload...", "Registrar mesmo assim" | caught |
| EV-30 | Voltar do navegador depois de gravar e enviar o mesmo lançamento | RL-12, AC-27 | Pergunta do RL-12 | Formulário volta vazio; ao reenviar, aparece a pergunta e nada é gravado | U "browser back after save" | caught |
| EV-31 | Duplo clique em "Registrar" | RL-12 | Um lançamento só (o segundo pediria confirmação) | 1 linha, lista de novembro | U "double click on Registrar" | caught |
| EV-32 | Dois ou cinco envios iguais ao mesmo tempo no servidor (os dois aparelhos da conta do casal) | RL-12, AC-27 | O segundo recebe a pergunta e não é gravado | Rodada 1: 2 paralelos gravaram os dois, sem pergunta, em 6 de 6 tentativas; 5 paralelos: 2 gravados. Rodada 2: 2 paralelos, 1 gravado e 1 pergunta em 10 de 10; 5 paralelos, 1 gravado e 4 perguntas em 10 de 10; 5 paralelos misturando "Padaria", "  PADARIA" e "padaria ", 1 gravado e 4 perguntas em 10 de 10; não duplicados (Otto e Luana) em paralelo, os 2 gravados em 10 de 10; 2 confirmados em paralelo depois de um existente, os 2 gravados (3 linhas) em 10 de 10. Na tela, dois navegadores: 1 gravado e 1 pergunta em 3 de 3 | Rodada 1: D, R, UR. Rodada 2: R2; D "2/5 identical requests in parallel" (`rows=1`); UR (ui-race-r2.out) | caught |

## Escapados
- Nenhum na rodada 2. Histórico da rodada 1, mantido abaixo: EV-32, corrigido no [handoff 28](handoffs/28-developer.md), com teste no [handoff 29](handoffs/29-qa.md), e caught na rodada 2.
- EV-32 (rodada 1): esperado que o segundo envio igual receba "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?" e não seja gravado; obtido: dois envios iguais ao mesmo tempo são gravados os dois, sem a pergunta (6 de 6 tentativas). Causa: code. A função de registro procura o duplicado e depois insere em comandos separados, sem transação nem trava, então os dois envios passam pela procura antes de qualquer um inserir. Nenhum teste cobre envios simultâneos. [confirmed] (evals/dup-probes.out, evals/race-repeat.out; src/server/transactions/register.ts, consulta de duplicado seguida do `insert`)
  - Sugestão: fazer a procura e a gravação numa transação com trava pela chave do RL-12 (por exemplo `pg_advisory_xact_lock` sobre valor, data, responsável e descrição normalizada), e acrescentar ao T-13 um teste com dois registros iguais em paralelo.

## Rodadas
- Rodada 1 · 2026-11-28: 32 casos, 31 caught, 1 escaped (EV-32). Enviado ao developer para correção, ou ao usuário para decidir.
- Rodada 2 · 2026-11-28: 32 casos, 32 caught, 0 escaped. EV-32 corrigido pelo handoff 28 (teste no handoff 29); os 31 casos caught da rodada 1 rodados de novo, sem regressão.

## Perguntas em aberto
- 1. Um envio direto ao servidor com tipo diferente de receita ou despesa (ex.: "transfer") recebe erro 500 do servidor e nada é gravado. A spec não tem mensagem para isso; a tela nunca envia esse valor. Não é um caso escapado. (observado em evals/dup-probes.out, "type 'transfer'"), sugestão: aceitar como está.
- 2. "Passado sem limite" aceita 01/01/0001; a lista desse mês abre com o título "Janeiro de 1". Quer um limite inferior (ex.: ano 1900), ou fica como está? Não é um caso escapado, porque a spec permite. (EV-15), sugestão: aceitar como está nesta demanda.

## Veredito
- warning: 32 de 32 casos caught na rodada 2, nenhum escapado; faltam as respostas do usuário às perguntas 1 e 2 (a rodada 2 observou de novo o mesmo comportamento: "transfer" dá 500 sem gravar, e 01/01/0001 é gravada; evals/dup-probes-r2.out).
