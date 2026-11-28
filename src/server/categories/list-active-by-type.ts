// Server query for the category field of the forms (AC-07).

import { and, asc, eq } from "drizzle-orm";
import { getDb } from "@/db/client";
import { categories } from "@/db/schema";
import type { TransactionType } from "@/domain/transactions/validate";

export type CategoryOption = { code: string; name: string };

/**
 * Active categories of one type, in the order of table 3.2 (categories-001),
 * kept in the `position` column.
 */
export async function listActiveCategoriesByType(
  type: TransactionType,
): Promise<CategoryOption[]> {
  return getDb()
    .select({ code: categories.code, name: categories.name })
    .from(categories)
    .where(and(eq(categories.type, type), eq(categories.active, true))) // RL-07
    .orderBy(asc(categories.position));
}
