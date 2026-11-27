---
id: credit-cards-003
module: credit-cards
source: manual-regras-financeiras.md
location: page 15 (section 6.2 Validações dos cartões)
kind: validation
summary: Tabela de validações do cadastro de cartão VC-01 a VC-05 com as mensagens exatas (apelido vazio ou repetido, dias de fechamento e vencimento fora de 1 a 28, limite negativo).
tokens: 150
---

# 6. Validações e mensagens

<!-- page 15 -->

### 6.2 Validações dos cartões

| Código | Situação | Mensagem |
|---|---|---|
| VC-01 | Apelido vazio | "Informe o apelido do cartão." |
| VC-02 | Apelido repetido | "Já existe um cartão com esse apelido." |
| VC-03 | Dia de fechamento fora de 1 a 28 | "O dia de fechamento deve ser de 1 a 28." |
| VC-04 | Dia de vencimento fora de 1 a 28 | "O dia de vencimento deve ser de 1 a 28." |
| VC-05 | Limite negativo | "O limite não pode ser negativo." |
