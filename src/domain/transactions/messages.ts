// The only message catalog of transactions (decision 0018). Texts copied
// literally from spec.md, "Mensagens e textos". No other file writes a message.

export const MESSAGES = {
  "SUCCESS-EXPENSE": "Despesa registrada.",
  "SUCCESS-INCOME": "Receita registrada.",
  "RL-12": "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?",
  "VL-01": "Informe o valor.",
  "VL-02": "O valor deve ser maior que zero.",
  "VL-03": "Use no máximo duas casas decimais.",
  "VL-04": "Valor acima do permitido. Confira o número digitado.",
  "VL-05": "Informe a data.",
  "VL-06": "Data inválida.",
  "VL-07": "A data não pode passar de 30 dias a partir de hoje.",
  "VL-08": "A descrição deve ter pelo menos 3 caracteres.",
  "VL-09": "A descrição deve ter no máximo 120 caracteres.",
  "VL-10": "Escolha uma categoria.",
  "VL-11": "Esta categoria não pode ser usada neste tipo de lançamento.",
  "VL-12": "Escolha a forma de pagamento.",
  // No code in the manual: texts defined by the user (spec.md, "Mensagens e textos").
  "RESPONSIBLE-EMPTY": "Escolha o responsável.",
  "NOTE-TOO-LONG": "A observação deve ter no máximo 500 caracteres.",
} as const;

export type MessageId = keyof typeof MESSAGES;

/** The text of a message id, exactly as in the spec. */
export function message(id: MessageId): string {
  return MESSAGES[id];
}
