import { describe, expect, it } from "vitest";
import {
  findDuplicate,
  isDuplicate,
  type DuplicateCandidate,
} from "@/domain/transactions/duplicate";

// T-11: duplicate rule tests. Oracle: spec.md, RL-12 ("Mesmo valor, data,
// descrição e responsável, registrados com menos de 2 minutos de diferença";
// "ignorar espaços do início e do fim e maiúsculas/minúsculas") and AC-27,
// AC-29, AC-32. Saving after confirmation (rest of AC-27) and the question on
// screen are covered by T-13 and T-21, not by this pure module.

// Given of AC-27: at 10:00:00 an expense of "50,00", date 27/11/2026,
// description "Padaria", responsible Otto was saved. Clock times are read in
// Brasília time (decision 0004); only the difference between them matters.
const at = (hhmmss: string) => new Date(`2026-11-27T${hhmmss}-03:00`);

const existing: DuplicateCandidate = {
  amountCents: 5000, // "50,00"
  date: "2026-11-27",
  description: "Padaria",
  responsible: "otto",
  registeredAt: at("10:00:00"),
};

const attempt = (overrides: Partial<DuplicateCandidate>): DuplicateCandidate => ({
  ...existing,
  ...overrides,
});

describe("RL-12 duplicate rule", () => {
  it("AC-27 the same expense confirmed at 10:01:59 is a duplicate", () => {
    const second = attempt({ registeredAt: at("10:01:59") });
    expect(isDuplicate(second, existing)).toBe(true);
    expect(findDuplicate(second, [existing])).toBe(existing);
  });

  it("AC-29 the same expense confirmed at 10:02:01 is not a duplicate", () => {
    const second = attempt({ registeredAt: at("10:02:01") });
    expect(isDuplicate(second, existing)).toBe(false);
    expect(findDuplicate(second, [existing])).toBeNull();
  });

  it("AC-29 exactly 2 minutes apart (10:02:00) is not a duplicate, since RL-12 says less than 2 minutes", () => {
    const second = attempt({ registeredAt: at("10:02:00") });
    expect(isDuplicate(second, existing)).toBe(false);
    expect(findDuplicate(second, [existing])).toBeNull();
  });

  it("AC-29 the same expense at 10:01:00 with responsible Luana is not a duplicate", () => {
    const second = attempt({ registeredAt: at("10:01:00"), responsible: "luana" });
    expect(isDuplicate(second, existing)).toBe(false);
    expect(findDuplicate(second, [existing])).toBeNull();
  });

  it('AC-32 description "padaria " at 10:01:00 is a duplicate of "Padaria"', () => {
    const second = attempt({ registeredAt: at("10:01:00"), description: "padaria " });
    expect(isDuplicate(second, existing)).toBe(true);
    expect(findDuplicate(second, [existing])).toBe(existing);
  });

  it('AC-32 description "  PADARIA" at 10:01:00 is a duplicate of "Padaria"', () => {
    const second = attempt({ registeredAt: at("10:01:00"), description: "  PADARIA" });
    expect(isDuplicate(second, existing)).toBe(true);
    expect(findDuplicate(second, [existing])).toBe(existing);
  });

  it('AC-32 description "Padaria Central" at 10:01:00 is not a duplicate', () => {
    const second = attempt({ registeredAt: at("10:01:00"), description: "Padaria Central" });
    expect(isDuplicate(second, existing)).toBe(false);
    expect(findDuplicate(second, [existing])).toBeNull();
  });
});
