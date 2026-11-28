---
demand: 0006-filter-person-view
created: 2026-11-28
updated: 2026-11-28
round: 1
cases: 27
caught: 27
escaped: 0
verdict: approved
---

# Evals · 0006 · Filtrar a lista do mês pela visão Otto, Luana ou Casal

## Escopo
- App: `NEXT_DIST_DIR=.next-e2e pnpm exec next build` (saída 0) e `next start --port 3160 --hostname 127.0.0.1` com `DATABASE_URL` = banco de testes (finance_test, 127.0.0.1:55433); app parado no fim, porta 3160 livre. O `next dev` do usuário na porta 3000 não foi tocado. [confirmed] (lsof; evals/server.log)
- Sondas: [evals/probes.mjs](evals/probes.mjs), saída em [evals/probes.out](evals/probes.out). Casos do servidor: GET direto da página renderizada no servidor, lendo o HTML (botão com `aria-pressed="true"`, linhas do `tbody`, mensagem `role="status"`, links). Casos de tela: Chromium (Playwright) com o app rodando. Dados falsos: os 6 lançamentos de spec.md, "Dados usados nos critérios", mais 5 lançamentos falsos de borda nos EV-13 a EV-15. [confirmed] (evals/probes.out)
- Spec: v2 · Plano: v2 · Construção: 263 testes passando (167 de unidade e integração + 96 de fluxo, [handoffs/14-qa.md](handoffs/14-qa.md))

## Casos

| Id | Ataque | Regra ou AC | Esperado | Obtido | Como foi provado | Resultado |
|---|---|---|---|---|---|---|
| EV-01 | `?visao=joao` | R2 do plano; AC-09 | "Casal" marcada, linhas de "Casal", sem mensagem | 200, "Casal" marcada, 5 linhas do AC-03, sem mensagem | servidor: GET `/lancamentos/2026-11?visao=joao` | caught |
| EV-02 | `?visao=OTTO` (maiúsculas) | R2 do plano | "Casal", sem mensagem | 200, "Casal" marcada, 5 linhas, sem mensagem | servidor: GET | caught |
| EV-03 | `?visao=` (vazio) | R2 do plano; AC-09 | "Casal", sem mensagem | 200, "Casal" marcada, 5 linhas, sem mensagem | servidor: GET | caught |
| EV-04 | `?visao=casal` explícito | AC-03; decisão 0019 | "Casal" com os 5 lançamentos | 200, "Casal" marcada, 5 linhas | servidor: GET | caught |
| EV-05 | `?visao=otto&visao=luana` (repetido) | R2 do plano | "Casal", sem erro | 200, "Casal" marcada, 5 linhas, sem mensagem | servidor: GET | caught |
| EV-06 | `?visao=otto%20` (espaço no fim) | R2 do plano | "Casal", sem erro | 200, "Casal" marcada, 5 linhas | servidor: GET | caught |
| EV-07 | `?visao=' OR 1=1--` | R2 do plano; RL-08 | "Casal", sem erro, nenhuma linha a mais | 200, "Casal" marcada, exatamente as 5 linhas | servidor: GET | caught |
| EV-08 | `visao` com 5000 caracteres | R2 do plano | "Casal", sem erro | 200, "Casal" marcada, 5 linhas | servidor: GET | caught |
| EV-09 | `?visao=otto&categoria=DES-ALI&tipo=income&forma=pix&total=1` | AC-07; decisão 0013 | só a visão filtra; só "Otto", "Luana", "Casal" | "Otto" marcada, "Padaria" e "Salário Otto" (outros parâmetros ignorados), botões "Otto", "Luana", "Casal" | servidor: GET | caught |
| EV-10 | `/?visao=otto` | AC-14 | abrir `/` começa em "Casal" | 307 para `/lancamentos/2026-11` (sem `visao`), "Casal" marcada, 5 linhas | servidor: GET sem seguir o redirect, depois GET do destino | caught |
| EV-11 | "Casal" é a soma; nenhuma linha da outra pessoa | AC-01, AC-02, AC-03; seção 1.3 | Otto: "Padaria", "Salário Otto"; Luana: "Mercado da semana", "Farmácia", "Salário Luana"; Casal = as duas | exatamente isso, na ordem da decisão 0007; Casal = união das duas; coluna Responsável só da pessoa da visão | servidor: GET das três visões | caught |
| EV-12 | mesma linha em duas visões | AC-04 | 27/11/2026, Despesa, "Mercado da semana", "Alimentação", Luana, R$ 1.234,56 nas duas | células iguais nas visões "Luana" e "Casal" | servidor: GET | caught |
| EV-13 | bordas do mês: 31/10, 01/11, 30/11, 01/12, responsável Otto | AC-05 | novembro em "Otto" só com datas de novembro | "Fim de novembro", "Padaria", "Salário Otto", "Início de novembro"; 31/10 e 01/12 fora | servidor: GET `/lancamentos/2026-11?visao=otto` | caught |
| EV-14 | bordas do mês em outubro | AC-05 | outubro em "Otto" só com datas de outubro | "Fim de outubro", "Aluguel" | servidor: GET `/lancamentos/2026-10?visao=otto` | caught |
| EV-15 | descrição "Presente para Otto", responsável Luana | RL-08 | a visão usa o responsável, não o texto | aparece em "Luana", não aparece em "Otto" | servidor: GET das duas visões | caught |
| EV-16 | mês sem lançamentos de Luana (dezembro) | AC-08 | só o cabeçalho, sem texto; "Luana" marcada | 200, 0 linhas, "Luana" marcada | servidor: GET `/lancamentos/2026-12?visao=luana` | caught |
| EV-17 | "Voltar" do formulário aberto em "Luana" | R1 do plano | lista do mês atual em "Luana" | `href="/lancamentos/2026-11?visao=luana"` | servidor: GET `/lancamentos/nova-despesa?visao=luana` | caught |
| EV-18 | "Voltar" com `visao=joao` e com `visao` repetido | R1 e R2 do plano | lista do mês atual em "Casal" | `/lancamentos/2026-11` nos dois | servidor: GET de nova-receita e nova-despesa | caught |
| EV-19 | AC-11 e depois recarregar a página | AC-11; PB-05 | "Casal" marcada, "Cinema" no topo destacada, "Despesa registrada." | antes e depois do reload: "Casal", "Cinema" no topo com destaque, "Despesa registrada.", 6 linhas | tela: lista em Otto → "Nova despesa" → Cinema/Luana → Registrar → reload | caught |
| EV-20 | trocar para "Otto" depois de EV-19 e voltar a "Casal" | P5; AC-06 | mensagem e destaque somem e não voltam | "Otto": 2 linhas, sem mensagem nem destaque; "Casal": 6 linhas, sem mensagem nem destaque | tela: cliques nos botões | caught |
| EV-21 | voltar do navegador depois de "Otto" e "Luana" | R3 do plano | trocar de visão não cria passo no histórico | volta para `/lancamentos/2026-10`, a página anterior | tela: outubro → novembro → Otto → Luana → voltar | caught |
| EV-22 | cliques rápidos: Otto, Luana, duplo clique em Otto | AC-06 | fica a última visão escolhida | "Otto" marcada, "Padaria" e "Salário Otto", endereço `?visao=otto` | tela | caught |
| EV-23 | erro de validação (valor 0,00) e depois corrigir, em "Luana" | AC-10 | "Despesa registrada.", "Luana", 4 lançamentos, "Cinema" no topo | o formulário ficou na tela no erro; depois: "Luana", "Cinema", "Mercado da semana", "Farmácia", "Salário Luana", mensagem e destaque | tela | caught |
| EV-24 | recarregar o formulário no meio e gravar "Livro" (15/10, Otto) | AC-13 | outubro em "Otto" com "Livro" e "Aluguel" | `/lancamentos/2026-10?visao=otto&registrado=…`, "Otto", "Livro", "Aluguel", "Despesa registrada.", "Livro" destacado | tela | caught |
| EV-25 | receita "Freela" (Otto) com `visao=joao` digitado no endereço do formulário | R2 do plano; AC-12 | volta em "Casal" com "Freela" no topo, destacada, "Receita registrada." | `/lancamentos/2026-11?registrado=…`, "Casal", "Freela" no topo e destacada, "Receita registrada." | tela | caught |
| EV-26 | AC-15: "Presente" (15/10, Luana) a partir de "Otto" | AC-15 | outubro em "Casal", "Presente" destacado, "Despesa registrada." | `/lancamentos/2026-10?registrado=…`, "Casal", "Presente", "Aluguel", mensagem e destaque | tela | caught |
| EV-27 | o banco depois de EV-26 | RL-08; princípio 2 | só o lançamento digitado, com o responsável escolhido | 7 linhas: as 6 da spec e "Presente"/luana; nada mais | consulta SQL no banco de testes | caught |

## Rodadas
- Rodada 1 · 2026-11-28: 27 casos, 27 caught, 0 escaped. Nada a corrigir.
- Depois da rodada 1 · 2026-11-28: a revisão (handoffs/18-reviewer.md) levou a C-01 e C-02, que mudaram o código sem mudar os endereços (handoffs/19-developer.md), e a T-01 e R1, que mudaram só os testes (handoffs/20-qa.md, 21-qa.md). As sondas não foram rodadas de novo: os 27 casos continuam valendo pela rodada 1, e os 268 testes (172 + 96) passam depois das mudanças. Sem perguntas abertas. [inferred] (handoffs/19-developer.md; handoffs/21-qa.md)

## Verdict
- approved: os 27 casos foram caught, no servidor e na tela; nenhum valor de `visao`, borda de mês ou fluxo interrompido mostrou linhas fora da visão ou gravou dado errado.
