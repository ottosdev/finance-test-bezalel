// Server query for the month list (AC-33, AC-34, AC-35), filtered by the
// person view (TRA-R10, decision 0019).

import { and, desc, eq, gte, lte } from "drizzle-orm";
import { getDb } from "@/db/client";
import { categories, transactions, type Transaction } from "@/db/schema";
import { monthRange, type YearMonth } from "@/lib/dates";
import { DEFAULT_VIEW, viewResponsible, type PersonView } from "@/domain/transactions/person-view";

/** One row of the month list: the transaction and the name of its category. */
export type MonthListItem = Transaction & { categoryName: string };

/**
 * Transactions whose date is in the given month, newest date first and, on the
 * same date, the last registered first (decision 0007, decision 0016).
 * "Otto" and "Luana" keep only the rows of that responsible; "Casal" keeps all
 * (the default, AC-09).
 */
export async function listMonthTransactions(
  month: YearMonth,
  view: PersonView = DEFAULT_VIEW,
): Promise<MonthListItem[]> {
  const { first, last } = monthRange(month);
  const only = viewResponsible(view);
  const rows = await getDb()
    .select({ transaction: transactions, categoryName: categories.name })
    .from(transactions)
    .innerJoin(categories, eq(categories.code, transactions.categoryCode))
    .where(
      and(
        gte(transactions.date, first),
        lte(transactions.date, last),
        only === null ? undefined : eq(transactions.responsible, only), // RL-08
      ),
    )
    .orderBy(desc(transactions.date), desc(transactions.registeredAt), desc(transactions.id));
  return rows.map(({ transaction, categoryName }) => ({ ...transaction, categoryName }));
}
