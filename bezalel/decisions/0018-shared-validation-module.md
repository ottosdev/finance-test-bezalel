---
decision: 0018-shared-validation-module
date: 2026-11-27
demand: 0001-register-transaction
recorded_in: 0001-register-transaction
modules: [transactions]
status: accepted
superseded_by:
---

# 0018 · Validação num módulo único, usado no navegador e no servidor, com um catálogo único de mensagens

## Contexto
A seção 6.3 do manual pede as mesmas validações no navegador e de novo no servidor, todas de uma vez, junto do campo. A spec da 0001 traz 14 mensagens de validação (VL-01 a VL-12 e duas definidas pelo usuário), além dos textos de sucesso e de duplicado, e as próximas demandas vão acrescentar outras (VL-13 a VL-17, cancelamento). [confirmed] (transactions-003, seções 6.1 e 6.3; work/0001-register-transaction/spec.md, "Mensagens e textos")

## Decisão
- As regras de cada campo ficam num único módulo TypeScript, sem dependência de tela nem de banco, chamado pelo formulário no navegador e pela gravação no servidor. Ele devolve todos os erros de uma vez, por campo.
- Todas as mensagens ficam num único catálogo, com os textos da spec copiados literalmente; nenhum outro arquivo escreve uma mensagem.
- A checagem que depende do banco (VL-11, categoria compatível com o tipo, e o duplicado do RL-12) roda só no servidor, depois do módulo comum.
- O formulário envia para o servidor por uma Server Action do Next.js. A Server Action só chama uma função de registro do servidor, que recebe os dados e o instante atual; os testes chamam essa função direto, como "requisição enviada direto ao servidor".
- Nenhuma biblioteca nova de validação: as regras são poucas e as mensagens são fixas.

> "[teste da Fase 6, resposta simulada] aprovado. Pode seguir com a construção até o fim." (2026-11-27, 0001-register-transaction, portão do plano v2)

## Alternativas consideradas
- Biblioteca de validação (por exemplo, Zod): não está em stack.md; seria uma escolha nova para regras que cabem em funções simples. Pode ser revista se as validações crescerem.
- Validar só no servidor: contraria a seção 6.3 (mensagens no navegador antes de enviar).
- Rota HTTP própria (Route Handler) em vez de Server Action: só valeria se outro cliente além do formulário precisasse gravar.

## Consequências
- Uma mensagem nova numa demanda futura entra no catálogo e no módulo, e vale nos dois lados de uma vez. (transactions-003, seção 6.3)
- Os testes de unidade (Vitest) cobrem cada regra sem navegador nem banco. (stack.md, "Testes")

## Onde se aplica
- modules/transactions/prd.md, TRA-R05
- work/0001-register-transaction/spec.md, AC-08 a AC-26 e AC-31
- work/0001-register-transaction/plan.md, T-08 e T-12
