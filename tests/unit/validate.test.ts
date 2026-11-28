import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { MESSAGES } from "@/domain/transactions/messages";
import {
  validateTransaction,
  type TransactionInput,
  type ValidateResult,
} from "@/domain/transactions/validate";

// T-09: shared validation tests. Oracle: spec.md, "Critérios de aceite"
// (AC-08, AC-09, AC-11 to AC-15, AC-17 to AC-19, AC-21, AC-23 to AC-26,
// AC-31) and "Mensagens e textos". Every expected text below is copied from
// the spec, never from src/. Reference date of the spec: today = 27/11/2026.

const TODAY = "2026-11-27";

// Texts copied literally from spec.md, "Mensagens e textos".
const SPEC = {
  successExpense: "Despesa registrada.",
  successIncome: "Receita registrada.",
  duplicate: "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?",
  vl01: "Informe o valor.",
  vl02: "O valor deve ser maior que zero.",
  vl03: "Use no máximo duas casas decimais.",
  vl04: "Valor acima do permitido. Confira o número digitado.",
  vl05: "Informe a data.",
  vl06: "Data inválida.",
  vl07: "A data não pode passar de 30 dias a partir de hoje.",
  vl08: "A descrição deve ter pelo menos 3 caracteres.",
  vl09: "A descrição deve ter no máximo 120 caracteres.",
  vl10: "Escolha uma categoria.",
  vl11: "Esta categoria não pode ser usada neste tipo de lançamento.",
  vl12: "Escolha a forma de pagamento.",
  responsibleEmpty: "Escolha o responsável.",
  noteTooLong: "A observação deve ter no máximo 500 caracteres.",
};

/** A valid expense ("campos não citados preenchidos com valores válidos"). */
function expense(overrides: Partial<TransactionInput> = {}): TransactionInput {
  return {
    type: "expense",
    amount: "50,00",
    date: "27/11/2026",
    description: "Padaria",
    categoryCode: "DES-ALI",
    responsible: "otto",
    paymentMethod: "pix",
    note: "",
    ...overrides,
  };
}

/** A valid income. */
function income(overrides: Partial<TransactionInput> = {}): TransactionInput {
  return {
    type: "income",
    amount: "8.500,00",
    date: "05/11/2026",
    description: "Salário de novembro",
    categoryCode: "REC-SAL",
    responsible: "otto",
    note: "",
    ...overrides,
  };
}

/** The messages by field, or a failure if the input was accepted. */
function messagesOf(result: ValidateResult): Record<string, string> {
  if (result.ok) throw new Error("Expected the input to be refused, but it was accepted.");
  return Object.fromEntries(Object.entries(result.errors).map(([field, e]) => [field, e!.message]));
}

function expectOnly(input: TransactionInput, field: string, text: string) {
  const result = validateTransaction(input, TODAY);
  expect(result.ok).toBe(false);
  // Nothing passes on to be stored: no value comes out of a refused input.
  expect(result).not.toHaveProperty("value");
  expect(messagesOf(result)).toEqual({ [field]: text });
}

function accepted(input: TransactionInput) {
  const result = validateTransaction(input, TODAY);
  if (!result.ok) {
    throw new Error(`Expected the input to be accepted, got ${JSON.stringify(result.errors)}.`);
  }
  return result.value;
}

const chars = (n: number, ch = "a") => ch.repeat(n);

describe("amount", () => {
  it("AC-08 refuses an empty amount with the VL-01 text next to the amount", () => {
    expectOnly(expense({ amount: "" }), "amount", SPEC.vl01);
  });

  it('AC-09 refuses "0,00" with the VL-02 text next to the amount', () => {
    expectOnly(expense({ amount: "0,00" }), "amount", SPEC.vl02);
  });

  it('AC-09 refuses "-10,00" with the VL-02 text next to the amount', () => {
    expectOnly(expense({ amount: "-10,00" }), "amount", SPEC.vl02);
  });

  it('AC-11 refuses "10,555" without rounding, with the VL-03 text next to the amount', () => {
    expectOnly(expense({ amount: "10,555" }), "amount", SPEC.vl03);
  });

  it('AC-12 accepts "1.000.000,00" as 100000000 cents', () => {
    expect(accepted(expense({ amount: "1.000.000,00" })).amountCents).toBe(100000000);
  });

  it('AC-12 refuses "1.000.000,01" with the VL-04 text next to the amount', () => {
    expectOnly(expense({ amount: "1.000.000,01" }), "amount", SPEC.vl04);
  });
});

describe("date", () => {
  it("AC-13 refuses an empty date with the VL-05 text next to the date", () => {
    expectOnly(expense({ date: "" }), "date", SPEC.vl05);
  });

  it("AC-14 refuses 31/02/2026 with the VL-06 text next to the date", () => {
    expectOnly(expense({ date: "31/02/2026" }), "date", SPEC.vl06);
  });

  it("AC-15 accepts 27/12/2026 when today is 27/11/2026", () => {
    expect(accepted(expense({ date: "27/12/2026" })).date).toBe("2026-12-27");
  });

  it("AC-15 refuses 28/12/2026 with the VL-07 text next to the date when today is 27/11/2026", () => {
    expectOnly(expense({ date: "28/12/2026" }), "date", SPEC.vl07);
  });
});

describe("description", () => {
  it('AC-17 refuses "ab" with the VL-08 text next to the description', () => {
    expectOnly(expense({ description: "ab" }), "description", SPEC.vl08);
  });

  it('AC-17 accepts "abc"', () => {
    expect(accepted(expense({ description: "abc" })).description).toBe("abc");
  });

  it("AC-18 refuses 121 characters with the VL-09 text next to the description", () => {
    expectOnly(expense({ description: chars(121) }), "description", SPEC.vl09);
  });

  it("AC-18 accepts exactly 120 characters", () => {
    expect(accepted(expense({ description: chars(120) })).description).toBe(chars(120));
  });

  it('AC-31 refuses "  ab  " with the VL-08 text next to the description', () => {
    expectOnly(expense({ description: "  ab  " }), "description", SPEC.vl08);
  });

  it('AC-31 refuses "   " (only 3 spaces) with the VL-08 text next to the description', () => {
    expectOnly(expense({ description: "   " }), "description", SPEC.vl08);
  });

  it("AC-31 accepts 120 characters plus 1 space at each end (122 in total)", () => {
    const typed = ` ${chars(120)} `;
    expect(typed).toHaveLength(122);
    expect(accepted(expense({ description: typed })).description).toBe(chars(120));
  });

  it('AC-31 gives " Padaria " as "Padaria"', () => {
    expect(accepted(expense({ description: " Padaria " })).description).toBe("Padaria");
  });

  it('AC-31 keeps the spaces in the middle: "Mercado  da semana" stays as typed', () => {
    expect(accepted(expense({ description: "Mercado  da semana" })).description).toBe(
      "Mercado  da semana",
    );
  });
});

describe("category, payment method, responsible and note", () => {
  it("AC-19 refuses an income without category with the VL-10 text next to the category", () => {
    expectOnly(income({ categoryCode: "" }), "categoryCode", SPEC.vl10);
  });

  it("AC-19 refuses an income with no category field at all with the VL-10 text", () => {
    expectOnly(income({ categoryCode: undefined }), "categoryCode", SPEC.vl10);
  });

  it("AC-21 refuses an expense without payment method with the VL-12 text next to the payment method", () => {
    expectOnly(expense({ paymentMethod: "" }), "paymentMethod", SPEC.vl12);
  });

  it("AC-21 refuses an expense with no payment method field at all with the VL-12 text", () => {
    expectOnly(expense({ paymentMethod: undefined }), "paymentMethod", SPEC.vl12);
  });

  it("AC-23 refuses an expense with the responsible untouched (empty) with the text next to the responsible", () => {
    expectOnly(expense({ responsible: "" }), "responsible", SPEC.responsibleEmpty);
  });

  it("AC-23 refuses a request without responsible with the same text", () => {
    expectOnly(expense({ responsible: undefined }), "responsible", SPEC.responsibleEmpty);
  });

  it("AC-24 accepts an empty note", () => {
    expect(accepted(expense({ note: "" })).note).toBe("");
  });

  it("AC-24 accepts a note of exactly 500 characters, complete", () => {
    const note = chars(500, "x");
    expect(accepted(expense({ note })).note).toBe(note);
  });

  it("AC-24 refuses a note of 501 characters with the text next to the note", () => {
    expectOnly(expense({ note: chars(501, "x") }), "note", SPEC.noteTooLong);
  });
});

describe("messages all at once", () => {
  it("AC-25 returns the four messages together, each for its own field, and keeps the data", () => {
    const input = expense({
      amount: "",
      description: "ab",
      categoryCode: "",
      responsible: "",
      date: "27/11/2026",
      paymentMethod: "debit",
      note: "teste",
    });
    const before = structuredClone(input);

    const result = validateTransaction(input, TODAY);

    expect(result.ok).toBe(false);
    expect(messagesOf(result)).toEqual({
      amount: SPEC.vl01,
      description: SPEC.vl08,
      categoryCode: SPEC.vl10,
      responsible: SPEC.responsibleEmpty,
    });
    // The typed data stays as it was: "ab", 27/11/2026, "Débito" and "teste".
    expect(input).toEqual(before);
  });

  it('AC-26 returns both messages for an expense with "0,00" and "ab"', () => {
    const result = validateTransaction(expense({ amount: "0,00", description: "ab" }), TODAY);

    expect(result.ok).toBe(false);
    expect(messagesOf(result)).toEqual({
      amount: SPEC.vl02,
      description: SPEC.vl08,
    });
  });
});

describe("message catalog", () => {
  // spec.md row label → catalog id. The rows "Ações" and "Nomes das
  // categorias" are labels and names, not messages of the catalog.
  const ROW_TO_ID: Record<string, keyof typeof MESSAGES> = {
    "Sucesso despesa": "SUCCESS-EXPENSE",
    "Sucesso receita": "SUCCESS-INCOME",
    "Duplicado (RL-12)": "RL-12",
    "VL-01": "VL-01",
    "VL-02": "VL-02",
    "VL-03": "VL-03",
    "VL-04": "VL-04",
    "VL-05": "VL-05",
    "VL-06": "VL-06",
    "VL-07": "VL-07",
    "VL-08": "VL-08",
    "VL-09": "VL-09",
    "VL-10": "VL-10",
    "VL-11": "VL-11",
    "VL-12": "VL-12",
    "Responsável vazio (sem código)": "RESPONSIBLE-EMPTY",
    "Observação acima de 500 (sem código)": "NOTE-TOO-LONG",
  };

  /** The rows of the "Mensagens e textos" table of the demand's spec.md. */
  function specMessageRows(): Map<string, string> {
    const specPath = path.resolve(
      import.meta.dirname,
      "../../bezalel/work/0001-register-transaction/spec.md",
    );
    const spec = readFileSync(specPath, "utf8");
    const section = spec.split("## Mensagens e textos")[1].split("\n## ")[0];
    const rows = new Map<string, string>();
    for (const line of section.split("\n")) {
      const cells = line.split("|").map((c) => c.trim());
      // | Código | Texto | Chunk | → ["", code, text, chunk, ""]
      if (cells.length < 5 || cells[1] === "Código" || cells[1].startsWith("---")) continue;
      const quoted = cells[2].match(/^"(.*)"$/);
      if (quoted) rows.set(cells[1], quoted[1]);
    }
    return rows;
  }

  it("catalog holds every message text of the spec, text by text", () => {
    expect(MESSAGES).toEqual({
      "SUCCESS-EXPENSE": SPEC.successExpense,
      "SUCCESS-INCOME": SPEC.successIncome,
      "RL-12": SPEC.duplicate,
      "VL-01": SPEC.vl01,
      "VL-02": SPEC.vl02,
      "VL-03": SPEC.vl03,
      "VL-04": SPEC.vl04,
      "VL-05": SPEC.vl05,
      "VL-06": SPEC.vl06,
      "VL-07": SPEC.vl07,
      "VL-08": SPEC.vl08,
      "VL-09": SPEC.vl09,
      "VL-10": SPEC.vl10,
      "VL-11": SPEC.vl11,
      "VL-12": SPEC.vl12,
      "RESPONSIBLE-EMPTY": SPEC.responsibleEmpty,
      "NOTE-TOO-LONG": SPEC.noteTooLong,
    });
  });

  it("catalog matches the spec.md table \"Mensagens e textos\", row by row", () => {
    const rows = specMessageRows();
    for (const [row, id] of Object.entries(ROW_TO_ID)) {
      expect(rows.has(row), `spec row "${row}"`).toBe(true);
      expect(MESSAGES[id], `${row} → ${id}`).toBe(rows.get(row));
    }
    // Every quoted message row of the spec, except the action label, is in the catalog.
    const messageRows = [...rows.keys()].filter((r) => r !== "Ações");
    expect(messageRows.sort()).toEqual(Object.keys(ROW_TO_ID).sort());
  });
});
