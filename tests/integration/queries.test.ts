import postgres from "postgres";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { listActiveCategoriesByType } from "@/server/categories/list-active-by-type";
import { listMonthTransactions } from "@/server/transactions/list-month";
import { registerTransaction, type RegisterRequest } from "@/server/transactions/register";

// T-15: integration tests of the server queries, against the Docker test
// database. Oracle: spec.md AC-07, AC-33, AC-34, AC-35 and plan.md PB-02.
// "Given ... já existem" rows are put straight into the database with their
// registration instant; the "When o usuário grava" step goes through the
// register function with a fixed instant. Texts copied from spec.md,
// "Mensagens e textos".

const DESPESA_REGISTRADA = "Despesa registrada.";
const RECEITA_REGISTRADA = "Receita registrada.";

const sql = postgres(process.env.DATABASE_URL!, { max: 1, onnotice: () => {} });

/** Instant in Brasília time (UTC-3): "2026-11-27T10:00:00" → 13:00:00Z. */
function brasilia(isoLocal: string): Date {
  return new Date(`${isoLocal}-03:00`);
}

type Existing = {
  type: "income" | "expense";
  amountCents: number;
  date: string; // YYYY-MM-DD
  description: string;
  categoryCode: string;
  responsible: "otto" | "luana";
  paymentMethod: "cash" | "debit" | "pix" | null;
  registeredAt: Date;
};

/** A transaction that "já existe" (Given), written straight into the test database. */
async function existing(t: Existing): Promise<void> {
  await sql`
    insert into transactions
      (type, amount_cents, date, description, category_code, responsible, payment_method, note, registered_at)
    values
      (${t.type}, ${t.amountCents}, ${t.date}, ${t.description}, ${t.categoryCode},
       ${t.responsible}, ${t.paymentMethod}, '', ${t.registeredAt})`;
}

/** The expense of AC-01. */
const AC01_EXPENSE: RegisterRequest = {
  type: "expense",
  amount: "1.234,56",
  date: "27/11/2026",
  description: "Mercado da semana",
  categoryCode: "DES-ALI",
  responsible: "luana",
  paymentMethod: "pix",
  note: "",
};

async function save(request: RegisterRequest, now: Date) {
  const result = await registerTransaction(request, now);
  if (result.status !== "saved") {
    throw new Error(`expected saved, got ${JSON.stringify(result)}`);
  }
  return result;
}

beforeEach(async () => {
  await sql`delete from transactions`;
});

afterAll(async () => {
  await sql`delete from transactions`;
  await sql.end();
});

describe("T-15 categories of one type", () => {
  it("AC-07 the new expense form gets exactly the 12 expense categories", async () => {
    const options = await listActiveCategoriesByType("expense");
    expect(options.map((o) => o.name)).toEqual([
      "Moradia",
      "Contas da casa",
      "Alimentação",
      "Restaurantes",
      "Transporte",
      "Saúde",
      "Educação",
      "Lazer",
      "Assinaturas",
      "Vestuário",
      "Presentes",
      "Outras despesas",
    ]);
  });

  it("AC-07 the new income form gets exactly the 4 income categories", async () => {
    const options = await listActiveCategoriesByType("income");
    expect(options.map((o) => o.name)).toEqual([
      "Salário",
      "Renda extra",
      "Rendimentos",
      "Outras receitas",
    ]);
  });
});

describe("T-15 month list", () => {
  it("AC-33 after saving the AC-01 expense, November 2026 lists exactly \"Mercado da semana\" and \"Padaria\", without \"Salário de outubro\"", async () => {
    // Given
    await existing({
      type: "income",
      amountCents: 850000,
      date: "2026-10-05",
      description: "Salário de outubro",
      categoryCode: "REC-SAL",
      responsible: "otto",
      paymentMethod: null,
      registeredAt: brasilia("2026-10-05T08:00:00"),
    });
    await existing({
      type: "expense",
      amountCents: 5000,
      date: "2026-11-20",
      description: "Padaria",
      categoryCode: "DES-ALI",
      responsible: "otto",
      paymentMethod: "pix",
      registeredAt: brasilia("2026-11-20T10:00:00"),
    });

    // When
    const result = await save(AC01_EXPENSE, brasilia("2026-11-27T11:00:00"));
    const list = await listMonthTransactions({ year: 2026, month: 11 });

    // Then
    expect(result.message).toBe(DESPESA_REGISTRADA);
    expect(list.map((t) => [t.description, t.date])).toEqual([
      ["Mercado da semana", "2026-11-27"],
      ["Padaria", "2026-11-20"],
    ]);
    expect(list.map((t) => t.description)).not.toContain("Salário de outubro");
  });

  it("AC-33 the new row carries date, type, description, category, responsible and amount: 27/11/2026, Despesa, Mercado da semana, Alimentação, Luana, 123456 cents", async () => {
    await save(AC01_EXPENSE, brasilia("2026-11-27T11:00:00"));
    const [row] = await listMonthTransactions({ year: 2026, month: 11 });
    expect(row).toMatchObject({
      date: "2026-11-27",
      type: "expense",
      description: "Mercado da semana",
      categoryName: "Alimentação",
      responsible: "luana",
      amountCents: 123456,
    });
  });

  it("AC-34 after saving the AC-16 income dated 15/03/2010, March 2010 lists it and no November 2026 transaction", async () => {
    // Given: hoje é 27/11/2026, with transactions in November 2026
    await existing({
      type: "expense",
      amountCents: 5000,
      date: "2026-11-20",
      description: "Padaria",
      categoryCode: "DES-ALI",
      responsible: "otto",
      paymentMethod: "pix",
      registeredAt: brasilia("2026-11-20T10:00:00"),
    });
    await save(AC01_EXPENSE, brasilia("2026-11-27T11:00:00"));

    // When
    const result = await save(
      {
        type: "income",
        amount: "8.500,00",
        date: "15/03/2010",
        description: "Salário de março",
        categoryCode: "REC-SAL",
        responsible: "otto",
        note: "",
      },
      brasilia("2026-11-27T11:30:00"),
    );
    const list = await listMonthTransactions({ year: 2010, month: 3 });

    // Then
    expect(result.message).toBe(RECEITA_REGISTRADA);
    expect(list.map((t) => t.id)).toContain(result.transaction.id);
    expect(list.find((t) => t.id === result.transaction.id)).toMatchObject({
      date: "2010-03-15",
      type: "income",
    });
    for (const t of list) {
      expect(t.date.startsWith("2010-03-")).toBe(true);
    }
    expect(list.map((t) => t.description)).not.toContain("Padaria");
    expect(list.map((t) => t.description)).not.toContain("Mercado da semana");
  });

  it("AC-35 November 2026 shows Mercado da semana, Farmácia, Padaria, Salário de novembro, top to bottom: date first, then registration time", async () => {
    // Given: hoje é 27/11/2026
    await existing({
      type: "income",
      amountCents: 850000,
      date: "2026-11-05",
      description: "Salário de novembro",
      categoryCode: "REC-SAL",
      responsible: "otto",
      paymentMethod: null,
      registeredAt: brasilia("2026-11-27T08:00:00"),
    });
    await existing({
      type: "expense",
      amountCents: 4590,
      date: "2026-11-27",
      description: "Farmácia",
      categoryCode: "DES-SAU",
      responsible: "otto",
      paymentMethod: "debit",
      registeredAt: brasilia("2026-11-27T09:00:00"),
    });
    await existing({
      type: "expense",
      amountCents: 5000,
      date: "2026-11-20",
      description: "Padaria",
      categoryCode: "DES-ALI",
      responsible: "otto",
      paymentMethod: "pix",
      registeredAt: brasilia("2026-11-27T10:30:00"),
    });

    // When: às 11:00 o usuário grava a despesa do AC-01
    await save(AC01_EXPENSE, brasilia("2026-11-27T11:00:00"));
    const list = await listMonthTransactions({ year: 2026, month: 11 });

    // Then
    expect(list.map((t) => t.description)).toEqual([
      "Mercado da semana",
      "Farmácia",
      "Padaria",
      "Salário de novembro",
    ]);
  });

  it("AC-35 \"Padaria\", registered after \"Farmácia\", stays below it because the date comes before the registration time", async () => {
    await existing({
      type: "expense",
      amountCents: 4590,
      date: "2026-11-27",
      description: "Farmácia",
      categoryCode: "DES-SAU",
      responsible: "otto",
      paymentMethod: "debit",
      registeredAt: brasilia("2026-11-27T09:00:00"),
    });
    await existing({
      type: "expense",
      amountCents: 5000,
      date: "2026-11-20",
      description: "Padaria",
      categoryCode: "DES-ALI",
      responsible: "otto",
      paymentMethod: "pix",
      registeredAt: brasilia("2026-11-27T10:30:00"),
    });
    const names = (await listMonthTransactions({ year: 2026, month: 11 })).map(
      (t) => t.description,
    );
    expect(names.indexOf("Farmácia")).toBeLessThan(names.indexOf("Padaria"));
  });

  it("PB-02 a month without transactions returns an empty list", async () => {
    await existing({
      type: "expense",
      amountCents: 5000,
      date: "2026-11-20",
      description: "Padaria",
      categoryCode: "DES-ALI",
      responsible: "otto",
      paymentMethod: "pix",
      registeredAt: brasilia("2026-11-20T10:00:00"),
    });
    expect(await listMonthTransactions({ year: 2026, month: 12 })).toEqual([]);
  });
});

// 0006-filter-person-view, T-04: the month query in each person view, against
// the test database. Oracle: bezalel/work/0006-filter-person-view/spec.md,
// "Dados usados nos critérios" and AC-01, AC-02, AC-03, AC-05, AC-08. Payment
// methods are not in the spec data: fake values, they do not change the view.

/** The six rows of spec.md, "Dados usados nos critérios" (hoje é 28/11/2026). */
async function specData(): Promise<void> {
  await existing({
    type: "expense",
    amountCents: 250000,
    date: "2026-10-10",
    description: "Aluguel",
    categoryCode: "DES-MOR",
    responsible: "otto",
    paymentMethod: "pix",
    registeredAt: brasilia("2026-10-10T09:00:00"),
  });
  await existing({
    type: "income",
    amountCents: 800000,
    date: "2026-11-05",
    description: "Salário Otto",
    categoryCode: "REC-SAL",
    responsible: "otto",
    paymentMethod: null,
    registeredAt: brasilia("2026-11-05T08:00:00"),
  });
  await existing({
    type: "income",
    amountCents: 750000,
    date: "2026-11-05",
    description: "Salário Luana",
    categoryCode: "REC-SAL",
    responsible: "luana",
    paymentMethod: null,
    registeredAt: brasilia("2026-11-05T08:05:00"),
  });
  await existing({
    type: "expense",
    amountCents: 5000,
    date: "2026-11-20",
    description: "Padaria",
    categoryCode: "DES-ALI",
    responsible: "otto",
    paymentMethod: "cash",
    registeredAt: brasilia("2026-11-20T10:30:00"),
  });
  await existing({
    type: "expense",
    amountCents: 8990,
    date: "2026-11-27",
    description: "Farmácia",
    categoryCode: "DES-SAU",
    responsible: "luana",
    paymentMethod: "debit",
    registeredAt: brasilia("2026-11-27T09:00:00"),
  });
  await existing({
    type: "expense",
    amountCents: 123456,
    date: "2026-11-27",
    description: "Mercado da semana",
    categoryCode: "DES-ALI",
    responsible: "luana",
    paymentMethod: "pix",
    registeredAt: brasilia("2026-11-27T11:00:00"),
  });
}

const NOVEMBER_2026 = { year: 2026, month: 11 };
const OCTOBER_2026 = { year: 2026, month: 10 };

describe("0006 T-04 month list by person view", () => {
  it("AC-01 view Otto in November 2026 lists exactly Padaria (20/11) and Salário Otto (05/11), top to bottom", async () => {
    await specData();
    const list = await listMonthTransactions(NOVEMBER_2026, "otto");
    expect(list.map((t) => [t.description, t.date])).toEqual([
      ["Padaria", "2026-11-20"],
      ["Salário Otto", "2026-11-05"],
    ]);
  });

  it("AC-01 view Otto in November 2026 shows no transaction whose responsible is Luana", async () => {
    await specData();
    const list = await listMonthTransactions(NOVEMBER_2026, "otto");
    expect(list).toHaveLength(2);
    expect(list.filter((t) => t.responsible === "luana")).toEqual([]);
  });

  it("AC-02 view Luana in November 2026 lists exactly Mercado da semana (27/11), Farmácia (27/11) and Salário Luana (05/11), top to bottom", async () => {
    await specData();
    const list = await listMonthTransactions(NOVEMBER_2026, "luana");
    expect(list.map((t) => [t.description, t.date])).toEqual([
      ["Mercado da semana", "2026-11-27"],
      ["Farmácia", "2026-11-27"],
      ["Salário Luana", "2026-11-05"],
    ]);
  });

  it("AC-02 view Luana in November 2026 shows no transaction whose responsible is Otto", async () => {
    await specData();
    const list = await listMonthTransactions(NOVEMBER_2026, "luana");
    expect(list).toHaveLength(3);
    expect(list.filter((t) => t.responsible === "otto")).toEqual([]);
  });

  it("AC-03 view Casal in November 2026 lists exactly 5 transactions: Mercado da semana, Farmácia, Padaria, Salário Luana (08:05), Salário Otto (08:00)", async () => {
    await specData();
    const list = await listMonthTransactions(NOVEMBER_2026, "casal");
    expect(list.map((t) => [t.description, t.date])).toEqual([
      ["Mercado da semana", "2026-11-27"],
      ["Farmácia", "2026-11-27"],
      ["Padaria", "2026-11-20"],
      ["Salário Luana", "2026-11-05"],
      ["Salário Otto", "2026-11-05"],
    ]);
  });

  it("AC-03 view Casal is the sum of Otto and Luana: 2 + 3 = 5, the same rows", async () => {
    await specData();
    const otto = await listMonthTransactions(NOVEMBER_2026, "otto");
    const luana = await listMonthTransactions(NOVEMBER_2026, "luana");
    const casal = await listMonthTransactions(NOVEMBER_2026, "casal");
    expect(otto).toHaveLength(2);
    expect(luana).toHaveLength(3);
    expect(casal).toHaveLength(5);
    expect(casal.map((t) => t.id).sort()).toEqual([...otto, ...luana].map((t) => t.id).sort());
  });

  it("AC-03 AC-09 without a view the query is the view Casal, with the same 5 rows in the same order", async () => {
    await specData();
    const noView = await listMonthTransactions(NOVEMBER_2026);
    const casal = await listMonthTransactions(NOVEMBER_2026, "casal");
    expect(noView.map((t) => t.description)).toEqual(casal.map((t) => t.description));
    expect(noView).toHaveLength(5);
  });

  it("AC-05 view Otto in November 2026 does not show Aluguel (10/10/2026)", async () => {
    await specData();
    const list = await listMonthTransactions(NOVEMBER_2026, "otto");
    expect(list.map((t) => t.description)).not.toContain("Aluguel");
  });

  it("AC-05 view Otto in October 2026 lists Aluguel as the only transaction", async () => {
    await specData();
    const list = await listMonthTransactions(OCTOBER_2026, "otto");
    expect(list.map((t) => [t.description, t.date])).toEqual([["Aluguel", "2026-10-10"]]);
  });

  it("AC-08 view Luana in October 2026 has no rows", async () => {
    await specData();
    expect(await listMonthTransactions(OCTOBER_2026, "luana")).toEqual([]);
  });
});
