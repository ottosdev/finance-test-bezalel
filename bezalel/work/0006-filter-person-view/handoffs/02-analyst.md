# 02 · analyst → orchestrator

## O que foi feito
- [spec.md](../spec.md) v1 escrita (`approved: false`), modo draft.
- Escopo: escolher a visão "Otto", "Luana" ou "Casal" na lista do mês `/lancamentos/AAAA-MM`; filtra pelo responsável (RL-08), "Casal" = soma das duas (transactions-001, seção 1.3); ordem da decisão 0007 mantida; único filtro (decisão 0013).
- 12 critérios de aceite sobre um conjunto fixo de dados (6 lançamentos, outubro e novembro de 2026): AC-01 a AC-07 [confirmed]/[inferred]; AC-08 a AC-12 [gap], dependem das perguntas.
- Lidos: request.md, context.md, prd.md e status.md de transactions, transactions-001, transactions-002 (RL-08, seção 2.4), decisões 0001, 0003, 0007, 0013, 0014, dashboard/index.md (só o resumo) e src/components/month-list.tsx (para o mês vazio e o destaque depois de gravar).

## O que não foi feito
- Nenhuma regra decidida para as lacunas. Nenhuma mudança no conhecimento (kind: feature).

## Perguntas em aberto
1. Visão ao abrir sem login (sugestão: "Casal").
2. Visão mantida depois de registrar, ao recarregar e entre meses (sugestão: mantém; abrir o app de novo volta à da pergunta 1).
3. Registro com responsável fora da visão escolhida (sugestão: passa para "Casal" e destaca o novo).
4. Totais por visão na lista (sugestão: não; ficam no painel).
5. Visão sem lançamentos no mês (sugestão: igual ao mês vazio, só cabeçalhos).

## Riscos
- Pergunta 3 é o risco real: hoje a mensagem de sucesso e o destaque dependem de a linha nova estar na lista (month-list.tsx procura o id em `rows`). Se a visão esconder o lançamento, a mensagem some. O plano precisa tratar isso conforme a resposta.
- Valor de visão desconhecido vindo do endereço ou do armazenamento (se a pergunta 2 levar a guardar a visão): o plano deve cair na visão padrão, sem erro. Não está escrito; é assunto do plano, não da regra.
- Cancelados, parcelas e navegação entre meses entram depois e precisam respeitar a visão.
- Na entrega, as respostas às perguntas 1 a 3 viram decisões novas em `bezalel/decisions/`.

## Verdict
warning: 5 perguntas abertas; a spec faz sentido e o núcleo (AC-01 a AC-07) está confirmado.
