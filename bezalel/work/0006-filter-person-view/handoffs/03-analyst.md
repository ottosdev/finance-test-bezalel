# 03 · analyst → orchestrator

## O que foi feito
- [spec.md](../spec.md) revisada para a v2 (`approved: false`), modo revise, com as respostas do usuário de 2026-11-28 (request.md, "Mensagens posteriores"), registradas literalmente em "Respostas do usuário".
- As 5 perguntas foram fechadas:
  1. Visão padrão sem escolha: "Casal" → AC-09 [confirmed].
  2. A visão se mantém ao registrar, recarregar e trocar de mês; abrir o app pelo endereço inicial volta a "Casal" → AC-10, AC-13, AC-14 [confirmed].
  3. Lançamento fora da visão: a lista passa para "Casal" e destaca a linha nova com a mensagem → AC-11 (despesa), AC-12 novo (receita, o sentido contrário) [confirmed].
  4. Sem totais na lista → Fora do escopo e AC-07 [confirmed].
  5. Visão vazia: só o cabeçalho, sem texto → AC-08 [confirmed].
- Novo AC-15 [inferred], que junta as respostas 2 e 3: lançamento fora da visão e com data em outro mês volta no mês da data, em "Casal", destacado.
- Agora são 15 critérios de aceite (eram 12). `chunks` sem mudança. Nenhuma mensagem nova.

## O que não foi feito
- Nenhuma mudança no conhecimento (kind: feature). As decisões das respostas 1 a 3 só são registradas na entrega.

## Riscos (para o plano)
- Destaque e mensagem dependem de a linha nova estar em `rows` (month-list.tsx). A troca para "Casal" (resposta 3) tem que ocorrer antes de a lista ser montada, senão a mensagem some.
- Onde a visão fica guardada não está definido. A resposta 2 pede que ela se mantenha ao recarregar e volte a "Casal" quando o app é aberto de novo pelo `/`, o que aponta para o endereço e não para o armazenamento. Isso fica para o plano.
- Se o endereço trouxer um valor de visão desconhecido, a lista deve abrir em "Casal" sem erro. É assunto do plano.
- As respostas são simuladas ("teste da Fase 8"). Vale como resposta, mas a aprovação no gate continua sendo do usuário.

## Verdict
approved: nenhuma pergunta aberta; a spec está pronta para o gate do usuário.
