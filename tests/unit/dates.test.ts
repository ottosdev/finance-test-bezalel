import { describe, expect, it } from "vitest";
import {
  checkFutureLimit,
  formatDateBr,
  maxAllowedDate,
  monthKey,
  monthOf,
  monthRange,
  parseDateBr,
  todayInBrasilia,
} from "@/lib/dates";

// T-07: date module tests. Oracle: spec.md AC-04, AC-13 to AC-16, AC-30,
// AC-34 and plan.md PB-07. The module returns only rule ids (decision 0018);
// the texts of VL-05 to VL-07 are checked against the spec in T-09.
// The suite must pass whatever the time zone of the test process is
// (plan.md, T-07): it is run with TZ=UTC and with other zones.

/** Reads a typed dd/mm/aaaa date that must be valid. */
function typed(input: string): string {
  const result = parseDateBr(input);
  if (!result.ok) throw new Error(`Expected "${input}" to be a valid date, got ${result.error}.`);
  return result.date;
}

describe("today in Brasília", () => {
  it("AC-04 fills the date with 27/11/2026 when it is 27/11/2026 in Brasília", () => {
    // 27/11/2026 09:00 in Brasília (UTC-3).
    const today = todayInBrasilia(new Date("2026-11-27T12:00:00Z"));
    expect(today).toBe("2026-11-27");
    expect(formatDateBr(today)).toBe("27/11/2026");
  });

  it("AC-30 gives today 27/11/2026 at 28/11/2026 02:30 UTC (23:30 in Brasília)", () => {
    const today = todayInBrasilia(new Date("2026-11-28T02:30:00Z"));
    expect(today).toBe("2026-11-27");
    expect(formatDateBr(today)).toBe("27/11/2026");
  });

  it("AC-30 accepts 27/12/2026 and refuses 28/12/2026 with VL-07 at 28/11/2026 02:30 UTC", () => {
    const today = todayInBrasilia(new Date("2026-11-28T02:30:00Z"));
    expect(checkFutureLimit(typed("27/12/2026"), today)).toBeNull();
    expect(checkFutureLimit(typed("28/12/2026"), today)).toBe("VL-07");
  });

  it("AC-30 turns the day at midnight in Brasília, not at midnight UTC", () => {
    // 28/11/2026 00:00 in Brasília is 03:00 UTC.
    expect(todayInBrasilia(new Date("2026-11-28T02:59:59Z"))).toBe("2026-11-27");
    expect(todayInBrasilia(new Date("2026-11-28T03:00:00Z"))).toBe("2026-11-28");
  });

  it("AC-30 does not depend on the time zone of the test process", () => {
    // The suite is run with TZ=UTC, Asia/Tokyo and America/Los_Angeles;
    // the same instant must give the same Brasília day in each one.
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    expect(todayInBrasilia(new Date("2026-11-28T02:30:00Z")), zone).toBe("2026-11-27");
    expect(todayInBrasilia(new Date("2026-11-27T12:00:00Z")), zone).toBe("2026-11-27");
  });
});

describe("parseDateBr", () => {
  it("AC-13 refuses an empty date with VL-05", () => {
    expect(parseDateBr("")).toEqual({ ok: false, error: "VL-05" });
  });

  it("AC-14 refuses 31/02/2026 with VL-06", () => {
    expect(parseDateBr("31/02/2026")).toEqual({ ok: false, error: "VL-06" });
  });

  it("PB-07 reads a date typed as dd/mm/aaaa", () => {
    expect(parseDateBr("27/11/2026")).toEqual({ ok: true, date: "2026-11-27" });
    expect(parseDateBr("15/03/2010")).toEqual({ ok: true, date: "2010-03-15" });
  });

  it("PB-07 refuses 31/02/2026 typed as dd/mm/aaaa with VL-06", () => {
    expect(parseDateBr("31/02/2026")).toEqual({ ok: false, error: "VL-06" });
  });

  it("PB-07 refuses a date not typed as dd/mm/aaaa with VL-06", () => {
    for (const input of ["2026-11-27", "27-11-2026", "27/11/26", "abc"]) {
      expect(parseDateBr(input), input).toEqual({ ok: false, error: "VL-06" });
    }
  });
});

describe("future limit", () => {
  it("AC-15 accepts 27/12/2026 when today is 27/11/2026 in Brasília", () => {
    expect(maxAllowedDate("2026-11-27")).toBe("2026-12-27");
    expect(checkFutureLimit(typed("27/12/2026"), "2026-11-27")).toBeNull();
  });

  it("AC-15 refuses 28/12/2026 with VL-07 when today is 27/11/2026 in Brasília", () => {
    expect(checkFutureLimit(typed("28/12/2026"), "2026-11-27")).toBe("VL-07");
  });

  it("AC-16 accepts 15/03/2010, with no limit in the past", () => {
    const date = typed("15/03/2010");
    expect(date).toBe("2010-03-15");
    expect(checkFutureLimit(date, "2026-11-27")).toBeNull();
    expect(formatDateBr(date)).toBe("15/03/2010");
  });
});

describe("month of a date", () => {
  it("AC-34 puts 15/03/2010 in the month of March 2010, from 01/03/2010 to 31/03/2010", () => {
    const month = monthOf(typed("15/03/2010"));
    expect(month).toEqual({ year: 2010, month: 3 });
    expect(monthKey(month)).toBe("2010-03");
    expect(monthRange(month)).toEqual({ first: "2010-03-01", last: "2010-03-31" });
  });

  it("AC-34 keeps November 2026 out of the March 2010 range", () => {
    const { first, last } = monthRange({ year: 2010, month: 3 });
    const november = typed("27/11/2026");
    expect(november >= first && november <= last).toBe(false);
  });

  it("AC-34 gives November 2026 from 01/11/2026 to 30/11/2026", () => {
    const month = monthOf(typed("27/11/2026"));
    expect(month).toEqual({ year: 2026, month: 11 });
    expect(monthRange(month)).toEqual({ first: "2026-11-01", last: "2026-11-30" });
  });
});
