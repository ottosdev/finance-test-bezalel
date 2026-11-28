---
demand: 0001-register-transaction
from: developer
to: orchestrator
mode: build
created: 2026-11-27
updated: 2026-11-27
tasks_done: [T-16, T-17, T-18]
tasks_open: []
verdict: warning
---

# Handoff 23 · desenvolvedor → orquestrador

## O que foi feito
- Tema e casca: [src/app/globals.css](../../../../src/app/globals.css), [src/app/layout.tsx](../../../../src/app/layout.tsx), `src/components/ui/` (button, input, native-select, label, textarea, table, gerados pelo shadcn/ui 4.23.1) (T-16). Cores do protótipo como tokens do tema, um tema escuro só; as telas usam só esses tokens e componentes. [confirmed] (prototype/index.html, `:root`)
- Lista do mês: `/` redireciona para `/lancamentos/AAAA-MM` do mês atual de Brasília; [src/app/lancamentos/[mes]/page.tsx](../../../../src/app/lancamentos/[mes]/page.tsx), [src/components/month-list.tsx](../../../../src/components/month-list.tsx) (T-17; AC-33 a AC-35, PB-01, PB-02, PB-05, PB-06, PB-08). Depois de gravar, o formulário vai para `?registrado=<id>`; a mensagem e o destaque valem enquanto a URL tiver esse id (recarregar mantém); "Nova despesa"/"Nova receita" tiram o id da entrada do histórico, então voltar não os traz de novo.
- Formulário: [src/components/transaction-form.tsx](../../../../src/components/transaction-form.tsx), `src/app/lancamentos/nova-despesa/page.tsx`, `src/app/lancamentos/nova-receita/page.tsx` (T-18). A data padrão é calculada no navegador, depois de montar a tela (não depende do relógio do servidor). Valor: ao digitar, só entram `0-9 . , -`; texto colado fica como está e dá VL-01 (PL-01). Validação comum antes de enviar; erros do servidor mostrados do mesmo jeito; caixa de duplicado dentro do formulário (`role="alert"`).

## Arquivos alterados
- `src/app/globals.css`, `src/app/layout.tsx` (changed, T-16); `src/components/ui/*.tsx` (new, T-16)
- `src/app/page.tsx` (changed, T-17); `src/app/lancamentos/[mes]/page.tsx`, `src/components/month-list.tsx` (new, T-17)
- `src/app/lancamentos/nova-despesa/page.tsx`, `src/app/lancamentos/nova-receita/page.tsx`, `src/components/transaction-form.tsx` (new, T-18)
- `package.json`, `pnpm-lock.yaml` (changed, T-16): dependências exigidas pelos componentes gerados: `cn` 0.5.2, `radix-ui` 1.8.1, `class-variance-authority` 0.7.1, `lucide-react` 1.81.0, versões fixas.

## Verificações
| Comando | Resultado | Prova |
|---|---|---|
| `pnpm typecheck` | sem erros | nada quebrou |
| `pnpm test` e `TZ=Asia/Tokyo pnpm vitest run` | passou 133 / falhou 0 em cada | nada quebrou |
| `pnpm test:e2e` (next build + next start na 3100) | passou 1 / falhou 0 | build de produção ok; `/` responde |
| sondagem de navegador na área temporária (não é teste, fora do repositório), contra o banco de testes na 3100 | PB-01, PB-02, AC-04 a AC-07, AC-25 (4 mensagens e dados mantidos), PL-01 (letras não entram; "1234.56" → "Informe o valor."), PB-07, AC-01 (lista, mensagem, R$ 1.234,56, destaque), recarregar mantém, voltar após "Nova despesa" sem mensagem, AC-27/AC-28/AC-32, AC-03 sem forma, AC-34 (Março de 2010), PB-03, AC-30 com navegador em UTC e relógio em 28/11/2026 02:30 UTC → 27/11/2026; nenhum erro no console | "Pronto quando" de T-17 e T-18 |

Não há script de lint. O `next dev` do usuário não foi parado nem tocado; o build foi para `.next-e2e`. Nada mudou em `bezalel/` fora deste handoff.

## Perguntas em aberto
- 1. A aba do navegador fica sem título, porque a spec não tem nome do app. (T-16) Sugestão: aceitar assim nesta demanda, ou o usuário dá o texto.
- 2. Aceita as 4 dependências do shadcn/ui acima? stack.md e o plano citam o shadcn/ui, não os pacotes. (T-16) Sugestão: aceitar; registrar em stack.md no fechamento.

## Riscos
- Pacote `cn` é novo (do autor do shadcn/ui), no lugar de clsx + tailwind-merge. [confirmed] (`pnpm view cn`)
- A data padrão aparece logo depois de a tela abrir, não no HTML do servidor; testes devem esperar o valor. [inferred] (AC-04, AC-30)

## Veredito
- warning: T-16 a T-18 prontos e suíte verde; o usuário precisa aceitar as 4 dependências do shadcn/ui (pergunta 2).
