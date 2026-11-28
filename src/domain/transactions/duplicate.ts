// Duplicate rule of a new transaction. Pure: no screen, no database.
// The server (T-12) loads the candidates and calls this module before saving.

import type { IsoDate } from "@/lib/dates";
import type { Responsible } from "./validate";

/** "menos de 2 minutos de diferença": exactly 2 minutes is not a duplicate. */
export const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // RL-12

/** The fields RL-12 compares, plus the registration instant (decision 0016). */
export type DuplicateCandidate = {
  amountCents: number;
  date: IsoDate;
  description: string;
  responsible: Responsible;
  registeredAt: Date;
};

/** The description as compared by RL-12: without the spaces at the ends, ignoring case. */
export function duplicateDescriptionKey(description: string): string {
  return description.trim().toLowerCase(); // decision 0006
}

/** True when the two registration instants are less than 2 minutes apart. */
export function isWithinDuplicateWindow(a: Date, b: Date): boolean {
  return Math.abs(a.getTime() - b.getTime()) < DUPLICATE_WINDOW_MS; // RL-12
}

/** Earliest registration instant that can still be a duplicate of an attempt at `now`. */
export function duplicateWindowStart(now: Date): Date {
  return new Date(now.getTime() - DUPLICATE_WINDOW_MS);
}

/**
 * RL-12: same amount, date, description and responsible, registered less than
 * 2 minutes apart. `attempt.registeredAt` is the instant of the new attempt.
 */
export function isDuplicate(attempt: DuplicateCandidate, existing: DuplicateCandidate): boolean {
  return (
    attempt.amountCents === existing.amountCents &&
    attempt.date === existing.date &&
    attempt.responsible === existing.responsible &&
    duplicateDescriptionKey(attempt.description) === duplicateDescriptionKey(existing.description) &&
    isWithinDuplicateWindow(attempt.registeredAt, existing.registeredAt)
  );
}

/** The first existing transaction that the attempt duplicates, or null. */
export function findDuplicate<T extends DuplicateCandidate>(
  attempt: DuplicateCandidate,
  existing: readonly T[],
): T | null {
  return existing.find((e) => isDuplicate(attempt, e)) ?? null;
}
