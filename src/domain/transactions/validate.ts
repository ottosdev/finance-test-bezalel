// Shared validation of a new transaction (decision 0018): called by the form
// in the browser and again by the server. Pure: no screen, no database.
// Returns every error at once, one per field (transactions-003, section 6.3).
// The checks that need the database (VL-11 and the RL-12 duplicate) run only
// on the server, after this module.

import { checkFutureLimit, parseDateBr, type IsoDate } from "@/lib/dates";
import { parseMoney } from "@/lib/money";
import { message, type MessageId } from "./messages";

// Same values as the enums of src/db/schema.ts (decision 0017). Not imported
// from there so the browser bundle does not pull the database layer.
export type TransactionType = "income" | "expense";
export type PaymentMethod = "cash" | "debit" | "pix";
export type Responsible = "otto" | "luana";

export const PAYMENT_METHODS: readonly PaymentMethod[] = ["cash", "debit", "pix"];
export const RESPONSIBLES: readonly Responsible[] = ["otto", "luana"];

export const DESCRIPTION_MIN = 3; // VL-08
export const DESCRIPTION_MAX = 120; // VL-09
export const NOTE_MAX = 500; // section 2.2, transactions-002

/** The fields as typed in the form, or as received by the server. */
export type TransactionInput = {
  type: TransactionType;
  amount: unknown; // "1.234,56"
  date: unknown; // "27/11/2026"
  description: unknown;
  categoryCode: unknown; // "DES-ALI"
  responsible: unknown; // "otto" | "luana"
  paymentMethod?: unknown; // "cash" | "debit" | "pix"; expense only
  note?: unknown;
};

export type TransactionField =
  | "amount"
  | "date"
  | "description"
  | "categoryCode"
  | "responsible"
  | "paymentMethod"
  | "note";

export type FieldError = { id: MessageId; message: string };
export type FieldErrors = Partial<Record<TransactionField, FieldError>>;

/** A transaction that passed the shared rules, ready for the server checks. */
export type ValidTransaction = {
  type: TransactionType;
  amountCents: number;
  date: IsoDate;
  description: string; // without the leading and trailing spaces
  categoryCode: string;
  responsible: Responsible;
  paymentMethod: PaymentMethod | null; // null for income
  note: string;
};

export type ValidateResult =
  | { ok: true; value: ValidTransaction }
  | { ok: false; errors: FieldErrors };

function fieldError(id: MessageId): FieldError {
  return { id, message: message(id) };
}

/** Length in characters (code points), so an accent or an emoji counts as one. */
function charCount(text: string): number {
  return [...text].length;
}

/** The description as it is validated and stored: without the spaces at the ends. */
export function normalizeDescription(input: unknown): string {
  return typeof input === "string" ? input.trim() : ""; // decision 0005
}

/**
 * Validates a new transaction against the rules of the spec.
 * `today` is "today" in Brasília time ("AAAA-MM-DD"), computed by the caller
 * from the current instant (decision 0004).
 */
export function validateTransaction(input: TransactionInput, today: IsoDate): ValidateResult {
  const errors: FieldErrors = {};

  // Amount: VL-01 (empty or malformed, PL-01), VL-02, VL-03, VL-04.
  const amount = parseMoney(input.amount);
  if (!amount.ok) errors.amount = fieldError(amount.error);

  // Date: VL-05, VL-06, then VL-07 (RL-03).
  const date = parseDateBr(input.date);
  if (!date.ok) {
    errors.date = fieldError(date.error);
  } else {
    const limit = checkFutureLimit(date.date, today); // VL-07
    if (limit) errors.date = fieldError(limit);
  }

  // Description: 3 to 120 characters, without the spaces at the ends (decision 0005).
  const description = normalizeDescription(input.description);
  if (charCount(description) < DESCRIPTION_MIN) {
    errors.description = fieldError("VL-08"); // VL-08
  } else if (charCount(description) > DESCRIPTION_MAX) {
    errors.description = fieldError("VL-09"); // VL-09
  }

  // Category: empty gives VL-10. Compatibility with the type (VL-11) is checked on the server.
  const categoryCode = typeof input.categoryCode === "string" ? input.categoryCode : "";
  if (categoryCode === "") errors.categoryCode = fieldError("VL-10"); // VL-10

  // Responsible: Otto or Luana; empty or any other value means none was chosen.
  const responsible = RESPONSIBLES.find((r) => r === input.responsible);
  if (!responsible) errors.responsible = fieldError("RESPONSIBLE-EMPTY");

  // Payment method: required for expense only (VL-12); income has none (RL-04).
  let paymentMethod: PaymentMethod | null = null;
  if (input.type === "expense") {
    paymentMethod = PAYMENT_METHODS.find((p) => p === input.paymentMethod) ?? null;
    if (!paymentMethod) errors.paymentMethod = fieldError("VL-12"); // VL-12
  }

  // Note: optional, up to 500 characters (section 2.2).
  const note = typeof input.note === "string" ? input.note : "";
  if (charCount(note) > NOTE_MAX) errors.note = fieldError("NOTE-TOO-LONG");

  if (Object.keys(errors).length > 0 || !amount.ok || !date.ok || !responsible) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      type: input.type,
      amountCents: amount.cents,
      date: date.date,
      description,
      categoryCode,
      responsible,
      paymentMethod,
      note,
    },
  };
}
