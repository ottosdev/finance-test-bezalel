---
demand: 0001-register-transaction
from: architect
to: orchestrator
created: 2026-11-27
updated: 2026-11-27
mode: prototype (revisão)
verdict: warning
---

# Handoff 06 · arquiteto → orquestrador

## O que foi feito
- [prototype/index.html](../prototype/index.html) reescrito com as respostas às perguntas 1 a 9 do handoff 05. As respostas estão em request.md, "Mensagens posteriores", 2026-11-27, e foram aplicadas literalmente.
- O texto registrado começa com "[teste da Fase 6, respostas do usuário simuladas pelo assistente]".
- Cada item respondido saiu de `suggestion` e passou a `confirmed`, com o número do item no título e na etiqueta:
  1. O bloco Entrada mostra o app abrindo na lista do mês atual, com as ações no topo.
  2. Novo estado "Mês sem lançamentos": só os cabeçalhos da tabela, sem texto nenhum.
  3. Rótulos, títulos, botões, cabeçalhos, "Selecione" e "(opcional)" mantidos; responsável em lista de seleção.
  4. Link "Voltar", que descarta o que foi digitado.
  5. Caixa dentro do formulário, com "Registrar mesmo assim" e "Voltar ao formulário".
  6. Data digitada como dd/mm/aaaa. A VL-06 aparece no navegador.
  7. "R$" só como rótulo. Valor aceito com ou sem separador de milhar (só na legenda).
  8. Receita e despesa se distinguem só pela coluna Tipo.
  9. A mensagem de sucesso fica até sair da lista ou começar outra ação.
- Nenhuma mensagem nova; os textos da spec não mudaram. Spec, request.md e decisões não foram tocados.

## Perguntas em aberto
1. Linha recém-gravada com fundo levemente laranja. Ela estava marcada como `suggestion` desde a v1 do protótipo, mas não entrou nas 9 perguntas. Sugestão: manter.

## Riscos
- Nenhuma resposta contradiz a spec. Os itens 1, 2, 4, 7 e 9 descrevem comportamento que nenhum AC cobre:
  - abrir na lista do mês atual;
  - lista vazia;
  - "Voltar" que descarta;
  - valor sem separador de milhar;
  - duração da mensagem de sucesso.
  O usuário pediu para não mudar a spec. No plano, esses itens precisam de tarefas e testes ligados ao protótipo confirmado, não a AC. O orquestrador deve confirmar isso no portão. O item 7 é o mais próximo de uma regra de entrada (RL-02).
- O registro em request.md diz que as respostas foram simuladas pelo assistente. Elas não valem como confirmação do usuário. O portão do protótipo exige o OK do próprio usuário.

## Veredito
- warning: 1 sugestão em aberto, 5 comportamentos sem AC e respostas marcadas como simuladas. A aprovação é do usuário.
