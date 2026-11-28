// Money in reais <-> integer cents. Pure: no screen, no database.
// Errors are returned as rule ids; their texts live only in the message catalog (decision 0018).

/** Error ids of the amount field. */
export type MoneyError = "VL-01" | "VL-02" | "VL-03" | "VL-04";

export type ParseMoneyResult =
  | { ok: true; cents: number }
  | { ok: false; error: MoneyError };

/** Largest accepted amount: R$ 1.000.000,00. */
export const MAX_AMOUNT_CENTS = 100_000_000; // VL-04

// PL-01: optional minus; integer part plain ("1234") or with thousands
// separators in groups of 3 ("1.234"); optional comma with the cents.
const MONEY_FORMAT = /^(-?)(\d+|\d{1,3}(?:\.\d{3})+)(?:,(\d+))?$/;

/** PL-01: the only characters the amount field accepts while typing. */
export function isMoneyInputChar(char: string): boolean {
  return /^[0-9.,-]$/.test(char);
}

/**
 * Reads the amount as typed ("1.234,56" or "1234,56") and returns cents
 * (123456), never rounding. Anything that is not a string, is empty or is
 * outside the PL-01 format gives VL-01.
 */
export function parseMoney(input: unknown): ParseMoneyResult {
  if (typeof input !== "string" || input === "") return { ok: false, error: "VL-01" }; // VL-01

  const match = MONEY_FORMAT.exec(input);
  if (!match) return { ok: false, error: "VL-01" }; // PL-01

  const [, sign, integerPart, fraction = ""] = match;
  if (fraction.length > 2) return { ok: false, error: "VL-03" }; // VL-03: never round (RL-02)

  // BigInt keeps huge inputs exact until compared with the ceiling.
  const cents =
    BigInt(integerPart.replaceAll(".", "")) * 100n + BigInt(fraction.padEnd(2, "0") || "0");
  const signed = sign === "-" ? -cents : cents;

  if (signed <= 0n) return { ok: false, error: "VL-02" }; // VL-02, RL-01
  if (signed > BigInt(MAX_AMOUNT_CENTS)) return { ok: false, error: "VL-04" }; // VL-04

  return { ok: true, cents: Number(signed) }; // RL-02
}

/** Formats cents as reais: 123456 -> "R$ 1.234,56" (RL-02). */
export function formatCents(cents: number): string {
  if (!Number.isSafeInteger(cents) || cents < 0) {
    throw new RangeError(`Expected a non-negative integer of cents, got ${cents}.`);
  }
  const reais = Math.floor(cents / 100).toString();
  const rest = (cents % 100).toString().padStart(2, "0");
  const grouped = reais.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `R$ ${grouped},${rest}`;
}
