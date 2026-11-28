---
demand: 0006-filter-person-view
from: evaluator
to: orchestrator
mode: report
created: 2026-11-28
updated: 2026-11-28
tasks_done: []
tasks_open: []
verdict: warning
---

# Handoff 17 · evaluator → orquestrador

## O que foi feito
- Conteúdo do report.md montado a partir de handoffs/14-qa.md, 15-evaluator.md e 16-security.md, spec v2, plano v2 e request.md ("Mensagens posteriores", 2026-11-28). [confirmed]
- evals.md não precisou de mudança: 27 caught, 0 escaped, nenhuma pergunta aberta. [confirmed] (evals.md)

## O que não foi feito
- report.md não foi gravado: a ferramenta Write recusou o arquivo nesta sessão ("Subagents should return findings as text, not write report files"). O conteúdo completo foi devolvido ao orquestrador na resposta, para gravar em bezalel/work/0006-filter-person-view/report.md antes do gate.

## Riscos e pedidos fora da pasta da demanda
- bezalel/decisions/0019-person-view-in-url.md está com `date:` vazio. [confirmed] (frontmatter)
- As respostas 1 a 3 da spec ainda não são decisões (0020 a 0022 propostas no relatório). [confirmed] (Glob em bezalel/decisions/)
- `pnpm dev` sem `--hostname`: demanda nova e separada (decisão do usuário, 2026-11-28). esbuild via drizzle-kit: risco de antes, sem decisão. [inferred] (handoffs/16-security.md)

## Verdict
- warning: o relatório está pronto, com veredito approved, mas o arquivo precisa ser gravado por quem chamou.
