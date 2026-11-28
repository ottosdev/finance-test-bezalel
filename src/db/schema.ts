import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// Decision 0017: base schema of transactions and categories.

/** Receita or despesa, shared by categories and transactions. */
export const transactionType = pgEnum("transaction_type", ["income", "expense"]);

/** Dinheiro, Débito, Pix. Cartão de crédito only arrives with demand 0002. */
export const paymentMethod = pgEnum("payment_method", ["cash", "debit", "pix"]);

/** Otto or Luana, fixed while there is no login (decision 0001). */
export const responsible = pgEnum("responsible", ["otto", "luana"]);

export const categories = pgTable("categories", {
  // The manual code (REC-SAL, DES-ALI...) is the key.
  code: text("code").primaryKey(),
  name: text("name").notNull(),
  type: transactionType("type").notNull(),
  active: boolean("active").notNull().default(true),
  // Order of table 3.2 (categories-001), used to list the choices.
  position: integer("position").notNull().unique(),
});

export const transactions = pgTable(
  "transactions",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    type: transactionType("type").notNull(),
    amountCents: integer("amount_cents").notNull(),
    // Only the date, no time.
    date: date("date", { mode: "string" }).notNull(),
    // Stored already without the leading and trailing spaces (decision 0005).
    description: text("description").notNull(),
    categoryCode: text("category_code")
      .notNull()
      .references(() => categories.code),
    responsible: responsible("responsible").notNull(),
    // Empty for income (RL-04).
    paymentMethod: paymentMethod("payment_method"),
    note: text("note").notNull().default(""),
    // Decision 0016: set by the server clock when saving; never by the browser.
    registeredAt: timestamp("registered_at", { withTimezone: true }).notNull(),
  },
  (t) => [
    check("transactions_amount_cents_positive", sql`${t.amountCents} > 0`), // RL-01
    check(
      "transactions_income_without_payment_method", // RL-04
      sql`${t.type} <> 'income' or ${t.paymentMethod} is null`,
    ),
    // Month list order (decision 0007): date, then registered_at.
    index("transactions_date_registered_at_idx").on(t.date, t.registeredAt),
  ],
);

export type Category = typeof categories.$inferSelect;
export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
