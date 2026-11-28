// Server side of registering a transaction (decision 0018): the Server Action
// only forwards to this function, and the tests call it directly as a
// "requisição enviada direto ao servidor". It receives the current instant so
// the tests can fix the time without a hook in production code (decision 0016).

import { and, eq, gt, lt, sql } from "drizzle-orm";
import { getDb } from "@/db/client";
import { categories, transactions, type Transaction } from "@/db/schema";
import { monthKey, monthOf, todayInBrasilia } from "@/lib/dates";
import {
  DUPLICATE_WINDOW_MS,
  duplicateDescriptionKey,
  duplicateWindowStart,
  findDuplicate,
} from "@/domain/transactions/duplicate";
import { message, type MessageId } from "@/domain/transactions/messages";
import {
  validateTransaction,
  type FieldErrors,
  type TransactionInput,
  type TransactionType,
} from "@/domain/transactions/validate";

const TRANSACTION_TYPES: readonly TransactionType[] = ["income", "expense"];

/** The fields as received from the form or from any other client. */
export type RegisterRequest = Omit<TransactionInput, "type"> & {
  type: unknown; // "income" | "expense"
  /** True only after the user answered "Registrar mesmo assim" (RL-12). */
  confirmDuplicate?: unknown;
};

export type RegisterResult =
  | { status: "invalid"; errors: FieldErrors }
  | { status: "duplicate"; message: string }
  | {
      status: "saved";
      transaction: Transaction;
      /** Month of the saved date, as the list route key "AAAA-MM" (AC-33, AC-34). */
      month: string;
      message: string;
    };

/**
 * Validates and saves a new transaction.
 * `now` is the server clock at the request: it gives "today" in Brasília time
 * (RL-03, decision 0004) and is stored as the registration instant (decision 0016).
 */
export async function registerTransaction(
  request: RegisterRequest,
  now: Date,
): Promise<RegisterResult> {
  const type = TRANSACTION_TYPES.find((t) => t === request.type);
  // The type is fixed by the screen, never typed by the user; the spec has no message for it.
  if (!type) throw new TypeError("Unknown transaction type.");

  const db = getDb();
  const today = todayInBrasilia(now); // RL-03
  const validation = validateTransaction({ ...request, type }, today);
  const errors: FieldErrors = validation.ok ? {} : { ...validation.errors };

  // VL-11 / RL-07: the category must exist, be active and match the type. Checked
  // here, on the server, together with the other errors (section 6.3).
  const categoryCode = typeof request.categoryCode === "string" ? request.categoryCode : "";
  if (categoryCode !== "" && !errors.categoryCode) {
    const [category] = await db
      .select({ type: categories.type, active: categories.active })
      .from(categories)
      .where(eq(categories.code, categoryCode))
      .limit(1);
    if (!category || !category.active || category.type !== type) {
      errors.categoryCode = { id: "VL-11", message: message("VL-11") }; // VL-11
    }
  }

  if (!validation.ok || Object.keys(errors).length > 0) {
    return { status: "invalid", errors };
  }
  // Income has no payment method (RL-04): validateTransaction already set it to null.
  const value = validation.value;

  // RL-12: the duplicate check and the insert run in one database transaction,
  // holding a lock on the RL-12 key, so two equal requests arriving together are
  // serialized: the second one sees the first one saved and gets the question.
  // The lock is released at commit or rollback.
  const duplicateKey = [
    value.amountCents,
    value.date,
    value.responsible,
    duplicateDescriptionKey(value.description), // decision 0006
  ].join("|");

  const saved = await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${duplicateKey}, 0))`);

    // RL-12: without the user's confirmation, look for a duplicate and ask, without saving.
    if (request.confirmDuplicate !== true) {
      const recent = await tx
        .select({
          amountCents: transactions.amountCents,
          date: transactions.date,
          description: transactions.description,
          responsible: transactions.responsible,
          registeredAt: transactions.registeredAt,
        })
        .from(transactions)
        .where(
          and(
            eq(transactions.amountCents, value.amountCents),
            eq(transactions.date, value.date),
            eq(transactions.responsible, value.responsible),
            gt(transactions.registeredAt, duplicateWindowStart(now)),
            lt(transactions.registeredAt, new Date(now.getTime() + DUPLICATE_WINDOW_MS)),
          ),
        );
      const duplicate = findDuplicate(
        { ...value, registeredAt: now }, // RL-12, decision 0006
        recent,
      );
      if (duplicate) return null;
    }

    const [inserted] = await tx
      .insert(transactions)
      .values({
        type: value.type,
        amountCents: value.amountCents,
        date: value.date,
        description: value.description, // without the spaces at the ends (decision 0005)
        categoryCode: value.categoryCode,
        responsible: value.responsible,
        paymentMethod: value.paymentMethod,
        note: value.note,
        registeredAt: now, // decision 0016: server clock
      })
      .returning();
    return inserted;
  });

  if (!saved) return { status: "duplicate", message: message("RL-12") };

  const success: MessageId = type === "expense" ? "SUCCESS-EXPENSE" : "SUCCESS-INCOME";
  return {
    status: "saved",
    transaction: saved,
    month: monthKey(monthOf(saved.date)),
    message: message(success),
  };
}
