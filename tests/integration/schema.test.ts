import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// T-03: schema tests. Oracle: spec.md AC-07, categories-001 section 3.2 and
// decision 0017 ("O banco também recusa..."). Category order is NOT tested
// here (open question on an ordering column; T-03 does not require it).

const sql = postgres(process.env.DATABASE_URL!, { max: 1, onnotice: () => {} });

async function countTransactions(): Promise<number> {
  const [{ n }] = await sql<{ n: number }[]>`select count(*)::int as n from transactions`;
  return n;
}

let transactionsBefore = 0;

beforeAll(async () => {
  transactionsBefore = await countTransactions();
});

afterAll(async () => {
  await sql.end();
});

// categories-001, section 3.2: code, name, type.
const EXPENSE = [
  ["DES-MOR", "Moradia"],
  ["DES-CON", "Contas da casa"],
  ["DES-ALI", "Alimentação"],
  ["DES-RES", "Restaurantes"],
  ["DES-TRA", "Transporte"],
  ["DES-SAU", "Saúde"],
  ["DES-EDU", "Educação"],
  ["DES-LAZ", "Lazer"],
  ["DES-ASS", "Assinaturas"],
  ["DES-VES", "Vestuário"],
  ["DES-PRE", "Presentes"],
  ["DES-OUT", "Outras despesas"],
] as const;

const INCOME = [
  ["REC-SAL", "Salário"],
  ["REC-EXT", "Renda extra"],
  ["REC-REN", "Rendimentos"],
  ["REC-OUT", "Outras receitas"],
] as const;

type Row = { code: string; name: string; type: string; active: boolean };

const byCode = (a: { code: string }, b: { code: string }) => a.code.localeCompare(b.code);

async function categoriesOf(type: "expense" | "income"): Promise<Row[]> {
  return sql<Row[]>`select code, name, type::text as type, active from categories where type = ${type}`;
}

/** A valid expense row; each refusal test changes one field. */
function validExpense(overrides: Record<string, unknown> = {}) {
  return {
    type: "expense",
    amount_cents: 123456,
    date: "2026-11-27",
    description: "Mercado da semana",
    category_code: "DES-ALI",
    responsible: "luana",
    payment_method: "pix",
    note: "",
    registered_at: "2026-11-27T13:00:00Z",
    ...overrides,
  };
}

/** Inserts inside a transaction that is always rolled back: nothing is left in the database. */
async function tryInsert(row: Record<string, unknown>): Promise<void> {
  const rollback = new Error("rollback");
  try {
    await sql.begin(async (tx) => {
      await tx`insert into transactions ${tx(row as Record<string, postgres.ParameterOrJSON<never>>)}`;
      throw rollback;
    });
  } catch (err) {
    if (err !== rollback) throw err;
  }
}

describe("T-03 categories seed", () => {
  it("AC-07 the database holds exactly the 16 default categories, all active", async () => {
    const rows = await sql<Row[]>`select code, name, type::text as type, active from categories`;
    expect(rows).toHaveLength(16);
    expect(rows.every((r) => r.active)).toBe(true);
  });

  it("AC-07 exactly the 12 expense categories with the codes and names of table 3.2", async () => {
    const rows = await categoriesOf("expense");
    expect(rows.map(({ code, name }) => ({ code, name })).sort(byCode)).toEqual(
      EXPENSE.map(([code, name]) => ({ code, name })).sort(byCode),
    );
    expect(rows.every((r) => r.active)).toBe(true);
  });

  it("AC-07 exactly the 4 income categories with the codes and names of table 3.2", async () => {
    const rows = await categoriesOf("income");
    expect(rows.map(({ code, name }) => ({ code, name })).sort(byCode)).toEqual(
      INCOME.map(([code, name]) => ({ code, name })).sort(byCode),
    );
    expect(rows.every((r) => r.active)).toBe(true);
  });
});

describe("T-03 database refusals (decision 0017)", () => {
  it("T-03 control: a valid expense is accepted (and rolled back)", async () => {
    await expect(tryInsert(validExpense())).resolves.toBeUndefined();
  });

  it("T-03 control: a valid income without payment method is accepted (and rolled back)", async () => {
    await expect(
      tryInsert(
        validExpense({
          type: "income",
          amount_cents: 850000,
          description: "Salário de novembro",
          category_code: "REC-SAL",
          responsible: "otto",
          payment_method: null,
        }),
      ),
    ).resolves.toBeUndefined();
  });

  it("T-03 refuses amount 0", async () => {
    await expect(tryInsert(validExpense({ amount_cents: 0 }))).rejects.toThrow(
      /transactions_amount_cents_positive/,
    );
  });

  it("T-03 refuses a negative amount", async () => {
    await expect(tryInsert(validExpense({ amount_cents: -1000 }))).rejects.toThrow(
      /transactions_amount_cents_positive/,
    );
  });

  it("T-03 refuses a category that does not exist", async () => {
    await expect(tryInsert(validExpense({ category_code: "DES-XXX" }))).rejects.toThrow(
      /foreign key/i,
    );
  });

  it("T-03 refuses a type outside the list", async () => {
    await expect(tryInsert(validExpense({ type: "transfer" }))).rejects.toThrow(
      /invalid input value for enum/i,
    );
  });

  it("T-03 refuses a payment method outside the list (credit card only in 0002)", async () => {
    await expect(tryInsert(validExpense({ payment_method: "credit_card" }))).rejects.toThrow(
      /invalid input value for enum/i,
    );
  });

  it("T-03 refuses a responsible outside the list", async () => {
    await expect(tryInsert(validExpense({ responsible: "carlos" }))).rejects.toThrow(
      /invalid input value for enum/i,
    );
  });

  it("T-03 refuses an income with a payment method", async () => {
    await expect(
      tryInsert(
        validExpense({
          type: "income",
          category_code: "REC-SAL",
          payment_method: "pix",
        }),
      ),
    ).rejects.toThrow(/transactions_income_without_payment_method/);
  });

  it("T-03 nothing was left in transactions by these tests", async () => {
    expect(await countTransactions()).toBe(transactionsBefore);
  });
});
