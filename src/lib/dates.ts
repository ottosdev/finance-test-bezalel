// Calendar dates for transactions. Pure: no screen, no database.
// A date is an ISO string "AAAA-MM-DD" (the database `date` column, string mode).
// All arithmetic is done in UTC on the calendar day, so the result never
// depends on the time zone of the browser or of the server (decision 0004).
// Errors are returned as rule ids; their texts live only in the message catalog (decision 0018).

/** A calendar date as "AAAA-MM-DD", e.g. "2026-11-27". */
export type IsoDate = string;

/** Error ids of the date field. */
export type DateError = "VL-05" | "VL-06" | "VL-07";

export type ParseDateResult =
  | { ok: true; date: IsoDate }
  | { ok: false; error: "VL-05" | "VL-06" };

/** The time zone that defines "today" (decision 0004). */
export const BRASILIA_TIME_ZONE = "America/Sao_Paulo";

/** How many days after today a date may be (RL-03). */
export const MAX_FUTURE_DAYS = 30; // RL-03, VL-07

const brasiliaDayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: BRASILIA_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function pad(value: number, size: number): string {
  return value.toString().padStart(size, "0");
}

function toIso(year: number, month: number, day: number): IsoDate {
  return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;
}

/** Days in a month (1 to 12) of a year, with leap years. */
function daysInMonth(year: number, month: number): number {
  const utc = new Date(0);
  utc.setUTCFullYear(year, month, 0); // day 0 of the next month = last day of this one
  return utc.getUTCDate();
}

function splitIso(date: IsoDate): { year: number; month: number; day: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) throw new RangeError(`Expected a date as AAAA-MM-DD, got "${date}".`);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    throw new RangeError(`Date does not exist: "${date}".`);
  }
  return { year, month, day };
}

/**
 * "Today" in Brasília time for the given instant (RL-03, decision 0004).
 * 2026-11-28T02:30:00Z -> "2026-11-27", whatever the local time zone.
 */
export function todayInBrasilia(instant: Date): IsoDate {
  if (Number.isNaN(instant.getTime())) throw new RangeError("Invalid instant.");
  const parts = brasiliaDayFormat.formatToParts(instant);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value);
  return toIso(part("year"), part("month"), part("day"));
}

/**
 * Reads a date typed as dd/mm/aaaa (PB-07) and returns it as "AAAA-MM-DD".
 * Empty gives VL-05; any other format or a day that does not exist
 * (31/02/2026, 00/01/2026, year 0000) gives VL-06.
 */
export function parseDateBr(input: unknown): ParseDateResult {
  if (input === undefined || input === null || input === "") {
    return { ok: false, error: "VL-05" }; // VL-05
  }
  if (typeof input !== "string") return { ok: false, error: "VL-06" }; // VL-06

  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input);
  if (!match) return { ok: false, error: "VL-06" }; // VL-06, PB-07

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    return { ok: false, error: "VL-06" }; // VL-06
  }
  return { ok: true, date: toIso(year, month, day) };
}

/** Formats "2026-11-27" as "27/11/2026". */
export function formatDateBr(date: IsoDate): string {
  const { year, month, day } = splitIso(date);
  return `${pad(day, 2)}/${pad(month, 2)}/${pad(year, 4)}`;
}

/** Adds (or subtracts) whole days to a calendar date. */
export function addDays(date: IsoDate, days: number): IsoDate {
  if (!Number.isSafeInteger(days)) throw new RangeError(`Expected whole days, got ${days}.`);
  const { year, month, day } = splitIso(date);
  const utc = new Date(0);
  utc.setUTCFullYear(year, month - 1, day + days);
  return toIso(utc.getUTCFullYear(), utc.getUTCMonth() + 1, utc.getUTCDate());
}

/** Latest date accepted on the given "today": today + 30 days (RL-03). */
export function maxAllowedDate(today: IsoDate): IsoDate {
  return addDays(today, MAX_FUTURE_DAYS); // RL-03
}

/**
 * Checks the future limit: up to today + 30 days, past without limit (RL-03).
 * Returns VL-07 when the date is after the limit, or null when it is accepted.
 */
export function checkFutureLimit(date: IsoDate, today: IsoDate): "VL-07" | null {
  splitIso(date); // throws on a date that is not "AAAA-MM-DD"
  // ISO strings with 4-digit years compare in calendar order.
  return date > maxAllowedDate(today) ? "VL-07" : null; // VL-07, RL-03
}

/** A month of a year, e.g. { year: 2026, month: 11 }. */
export type YearMonth = { year: number; month: number };

/** The month of a date: "2026-11-27" -> { year: 2026, month: 11 }. */
export function monthOf(date: IsoDate): YearMonth {
  const { year, month } = splitIso(date);
  return { year, month };
}

/** The route key of a month: { year: 2026, month: 11 } -> "2026-11". */
export function monthKey({ year, month }: YearMonth): string {
  assertYearMonth({ year, month });
  return `${pad(year, 4)}-${pad(month, 2)}`;
}

/** Reads a route key "AAAA-MM"; returns null when it is not a real month. */
export function parseMonthKey(key: string): YearMonth | null {
  const match = /^(\d{4})-(\d{2})$/.exec(key);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (year < 1 || month < 1 || month > 12) return null;
  return { year, month };
}

/** First and last day of a month: November 2026 -> "2026-11-01" to "2026-11-30". */
export function monthRange({ year, month }: YearMonth): { first: IsoDate; last: IsoDate } {
  assertYearMonth({ year, month });
  return { first: toIso(year, month, 1), last: toIso(year, month, daysInMonth(year, month)) };
}

const MONTH_NAMES_PT = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
] as const;

/** Month name in Portuguese, lower case: 11 -> "novembro". */
export function monthNamePt(month: number): string {
  assertYearMonth({ year: 1, month });
  return MONTH_NAMES_PT[month - 1];
}

/** Title of the month list (PB-08): { year: 2026, month: 11 } -> "Novembro de 2026". */
export function monthTitlePt({ year, month }: YearMonth): string {
  assertYearMonth({ year, month });
  const name = monthNamePt(month);
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} de ${year}`;
}

function assertYearMonth({ year, month }: YearMonth): void {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new RangeError(`Expected a year from 1 to 9999, got ${year}.`);
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError(`Expected a month from 1 to 12, got ${month}.`);
  }
}
