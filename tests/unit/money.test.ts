import { describe, expect, it } from "vitest";
import { formatCents, isMoneyInputChar, parseMoney } from "@/lib/money";

// T-05: money module tests. Oracle: spec.md AC-01, AC-03, AC-08 to AC-12,
// AC-33 and plan.md PB-04 and PL-01. The module returns only rule ids
// (decision 0018); the message texts are checked against the spec in T-09.

function expectCents(input: string, cents: number) {
  expect(parseMoney(input)).toEqual({ ok: true, cents });
}

function expectRefused(input: string, error: "VL-01" | "VL-02" | "VL-03" | "VL-04") {
  const result = parseMoney(input);
  expect(result).toEqual({ ok: false, error });
  // Refused: no amount in cents comes out, rounded or not.
  expect(result).not.toHaveProperty("cents");
}

describe("parseMoney", () => {
  it('AC-01 reads "1.234,56" as 123456 cents', () => {
    expectCents("1.234,56", 123456);
  });

  it('AC-03 reads "8.500,00" as 850000 cents', () => {
    expectCents("8.500,00", 850000);
  });

  it("AC-08 refuses an empty amount with VL-01", () => {
    expectRefused("", "VL-01");
  });

  it('AC-09 refuses "0,00" with VL-02', () => {
    expectRefused("0,00", "VL-02");
  });

  it('AC-09 refuses "-10,00" with VL-02', () => {
    expectRefused("-10,00", "VL-02");
  });

  it('AC-10 accepts the minimum "0,01" as 1 cent', () => {
    expectCents("0,01", 1);
  });

  it('AC-11 refuses "10,555" with VL-03 and does not round it', () => {
    expectRefused("10,555", "VL-03");
  });

  it('AC-12 accepts the ceiling "1.000.000,00" as 100000000 cents', () => {
    expectCents("1.000.000,00", 100000000);
  });

  it('AC-12 refuses "1.000.000,01" with VL-04', () => {
    expectRefused("1.000.000,01", "VL-04");
  });

  it('PB-04 reads "1.234,56" (with thousands separator) as 123456 cents', () => {
    expectCents("1.234,56", 123456);
  });

  it('PB-04 reads "1234,56" (without thousands separator) as 123456 cents', () => {
    expectCents("1234,56", 123456);
  });

  it('PB-04 "R$" is only a label: "R$ 1.234,56" typed in the field is not a valid amount', () => {
    // PL-01: only digits, comma, dot and minus are part of the amount.
    expectRefused("R$ 1.234,56", "VL-01");
  });

  for (const malformed of ["abc", "12a", "1.23,45", "1234.56", "1.2345,00", "1,234,56"]) {
    it(`PL-01 refuses the malformed amount "${malformed}" with VL-01 and gives no cents`, () => {
      expectRefused(malformed, "VL-01");
    });
  }
});

describe("isMoneyInputChar", () => {
  it("PL-01 lets digits, comma, dot and minus in while typing", () => {
    for (const char of ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ",", ".", "-"]) {
      expect(isMoneyInputChar(char), char).toBe(true);
    }
  });

  it("PL-01 keeps any other character out while typing", () => {
    for (const char of ["a", "Z", "R", "$", " ", "+", "e", "/", "_"]) {
      expect(isMoneyInputChar(char), JSON.stringify(char)).toBe(false);
    }
  });
});

describe("formatCents", () => {
  it('AC-33 formats 123456 cents as "R$ 1.234,56"', () => {
    expect(formatCents(123456)).toBe("R$ 1.234,56");
  });
});
