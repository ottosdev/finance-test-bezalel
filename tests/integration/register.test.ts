import postgres from "postgres";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { registerTransaction, type RegisterRequest } from "@/server/transactions/register";

// T-13: integration tests of the register function ("requisição enviada direto
// ao servidor"), against the Docker test database, with the instant fixed.
// Oracle: spec.md (ACs and "Mensagens e textos") and plan.md (PL-01).
// Every expected text below is copied from spec.md, "Mensagens e textos".

const DESPESA_REGISTRADA = "Despesa registrada.";
const RECEITA_REGISTRADA = "Receita registrada.";
const DUPLICADO =
  "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?";
const VL_01 = "Informe o valor.";
const VL_02 = "O valor deve ser maior que zero.";
const VL_04 = "Valor acima do permitido. Confira o número digitado.";
const VL_07 = "A data não pode passar de 30 dias a partir de hoje.";
const VL_08 = "A descrição deve ter pelo menos 3 caracteres.";
const VL_11 = "Esta categoria não pode ser usada neste tipo de lançamento.";
const RESPONSAVEL_VAZIO = "Escolha o responsável.";
const OBSERVACAO_LONGA = "A observação deve ter no máximo 500 caracteres.";

const sql = postgres(process.env.DATABASE_URL!, { max: 1, onnotice: () => {} });

type Row = {
  id: number;
  type: string;
  amount_cents: number;
  date: string;
  description: string;
  category_code: string;
  responsible: string;
  payment_method: string | null;
  note: string;
};

async function rows(): Promise<Row[]> {
  return sql<Row[]>`
    select id, type::text as type, amount_cents, to_char(date, 'YYYY-MM-DD') as date,
           description, category_code, responsible::text as responsible,
           payment_method::text as payment_method, note
    from transactions order by id`;
}

async function count(): Promise<number> {
  const [{ n }] = await sql<{ n: number }[]>`select count(*)::int as n from transactions`;
  return n;
}

async function rowById(id: number): Promise<Row> {
  const found = (await rows()).find((r) => r.id === id);
  if (!found) throw new Error(`transaction ${id} not in the database`);
  return found;
}

/** Instant in Brasília time (UTC-3): "27/11/2026 10:00:00" → 13:00:00Z. */
function brasilia(isoLocal: string): Date {
  return new Date(`${isoLocal}-03:00`);
}

/** "Hoje = 27/11/2026, no horário de Brasília" (data de referência dos ACs). */
const TODAY_NOON = brasilia("2026-11-27T12:00:00");

/** A valid expense; each test changes only what its AC says. */
function expense(overrides: Partial<RegisterRequest> = {}): RegisterRequest {
  return {
    type: "expense",
    amount: "50,00",
    date: "27/11/2026",
    description: "Padaria",
    categoryCode: "DES-ALI",
    responsible: "otto",
    paymentMethod: "pix",
    note: "",
    ...overrides,
  };
}

/** A valid income; each test changes only what its AC says. */
function income(overrides: Partial<RegisterRequest> = {}): RegisterRequest {
  return {
    type: "income",
    amount: "8.500,00",
    date: "05/11/2026",
    description: "Salário de novembro",
    categoryCode: "REC-SAL",
    responsible: "otto",
    note: "",
    ...overrides,
  };
}

async function save(request: RegisterRequest, now: Date = TODAY_NOON) {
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

describe("T-13 happy path", () => {
  it("AC-01 an expense on Pix is saved with 123456 cents, DES-ALI, Luana, Pix, empty note, in November 2026", async () => {
    const result = await save(
      expense({
        amount: "1.234,56",
        date: "27/11/2026",
        description: "Mercado da semana",
        categoryCode: "DES-ALI",
        responsible: "luana",
        paymentMethod: "pix",
        note: "",
      }),
    );
    expect(result.message).toBe(DESPESA_REGISTRADA);
    expect(result.month).toBe("2026-11");
    expect(await rowById(result.transaction.id)).toMatchObject({
      type: "expense",
      amount_cents: 123456,
      date: "2026-11-27",
      description: "Mercado da semana",
      category_code: "DES-ALI",
      responsible: "luana",
      payment_method: "pix",
      note: "",
    });
    expect(await count()).toBe(1);
  });

  it("AC-02 one expense in cash and another on debit are both saved, each with its payment method", async () => {
    const cash = await save(expense({ description: "Feira", paymentMethod: "cash" }));
    const debit = await save(
      expense({ description: "Farmácia", paymentMethod: "debit" }),
      brasilia("2026-11-27T12:00:30"),
    );
    expect(cash.message).toBe(DESPESA_REGISTRADA);
    expect(debit.message).toBe(DESPESA_REGISTRADA);
    expect((await rowById(cash.transaction.id)).payment_method).toBe("cash");
    expect((await rowById(debit.transaction.id)).payment_method).toBe("debit");
    expect(await count()).toBe(2);
  });

  it("AC-03 an income is saved with 850000 cents, REC-SAL, Otto and no payment method, in November 2026", async () => {
    const result = await save(
      income({
        amount: "8.500,00",
        date: "05/11/2026",
        description: "Salário de novembro",
        categoryCode: "REC-SAL",
        responsible: "otto",
      }),
    );
    expect(result.message).toBe(RECEITA_REGISTRADA);
    expect(result.month).toBe("2026-11");
    expect(await rowById(result.transaction.id)).toMatchObject({
      type: "income",
      amount_cents: 850000,
      date: "2026-11-05",
      category_code: "REC-SAL",
      responsible: "otto",
      payment_method: null,
    });
  });
});

describe("T-13 amount", () => {
  it("AC-10 amount \"0,01\" is saved as 1 cent", async () => {
    const result = await save(expense({ amount: "0,01" }));
    expect((await rowById(result.transaction.id)).amount_cents).toBe(1);
  });

  it("AC-12 amount \"1.000.000,00\" is saved as 100000000 cents", async () => {
    const result = await save(expense({ amount: "1.000.000,00" }));
    expect((await rowById(result.transaction.id)).amount_cents).toBe(100000000);
  });

  it("AC-12 amount \"1.000.000,01\" is refused with the VL-04 message and nothing is saved", async () => {
    const result = await registerTransaction(expense({ amount: "1.000.000,01" }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.amount?.message).toBe(VL_04);
    expect(await count()).toBe(0);
  });

  it("PL-01 amount \"1234.56\" sent straight to the server is refused with \"Informe o valor.\" and nothing is saved", async () => {
    const result = await registerTransaction(expense({ amount: "1234.56" }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.amount?.message).toBe(VL_01);
    expect(await count()).toBe(0);
  });

  it("PL-01 amount with letters (\"12a\") sent straight to the server is refused with \"Informe o valor.\" and nothing is saved", async () => {
    const result = await registerTransaction(expense({ amount: "12a" }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.amount?.message).toBe(VL_01);
    expect(await count()).toBe(0);
  });
});

describe("T-13 date", () => {
  it("AC-15 with today 27/11/2026, date 27/12/2026 is saved", async () => {
    const result = await save(expense({ date: "27/12/2026" }), TODAY_NOON);
    expect((await rowById(result.transaction.id)).date).toBe("2026-12-27");
  });

  it("AC-15 with today 27/11/2026, date 28/12/2026 is refused with the VL-07 message and nothing is saved", async () => {
    const result = await registerTransaction(expense({ date: "28/12/2026" }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.date?.message).toBe(VL_07);
    expect(await count()).toBe(0);
  });

  it("AC-16 an income dated 15/03/2010 is saved with that date", async () => {
    const result = await save(income({ date: "15/03/2010" }));
    expect((await rowById(result.transaction.id)).date).toBe("2010-03-15");
  });

  it("AC-34 an income dated 15/03/2010 returns \"Receita registrada.\" and the month March 2010", async () => {
    const result = await save(income({ date: "15/03/2010" }));
    expect(result.message).toBe(RECEITA_REGISTRADA);
    expect(result.month).toBe("2010-03");
  });

  const UTC_0230 = new Date("2026-11-28T02:30:00Z"); // 27/11/2026 23:30 in Brasília

  it("AC-30 at 28/11/2026 02:30 UTC a request straight to the server with date 28/12/2026 is refused with the VL-07 message", async () => {
    const result = await registerTransaction(expense({ date: "28/12/2026" }), UTC_0230);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.date?.message).toBe(VL_07);
    expect(await count()).toBe(0);
  });

  it("AC-30 at 28/11/2026 02:30 UTC date 27/12/2026 is saved", async () => {
    const result = await save(expense({ date: "27/12/2026" }), UTC_0230);
    expect((await rowById(result.transaction.id)).date).toBe("2026-12-27");
  });
});

describe("T-13 description", () => {
  it("AC-31 description \"  ab  \" is refused with the VL-08 message and nothing is saved", async () => {
    const result = await registerTransaction(expense({ description: "  ab  " }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.description?.message).toBe(VL_08);
    expect(await count()).toBe(0);
  });

  it("AC-31 description of only 3 spaces is refused with the VL-08 message and nothing is saved", async () => {
    const result = await registerTransaction(expense({ description: "   " }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.description?.message).toBe(VL_08);
    expect(await count()).toBe(0);
  });

  it("AC-31 120 characters plus 1 space at each end (122 in total) is saved", async () => {
    const core = "a".repeat(120);
    const result = await save(expense({ description: ` ${core} ` }));
    expect((await rowById(result.transaction.id)).description).toBe(core);
  });

  it("AC-31 description \" Padaria \" is saved as \"Padaria\"", async () => {
    const result = await save(expense({ description: " Padaria " }));
    expect((await rowById(result.transaction.id)).description).toBe("Padaria");
  });

  it("AC-31 description \"Mercado  da semana\" (2 spaces in the middle) is saved unchanged", async () => {
    const result = await save(expense({ description: "Mercado  da semana" }));
    expect((await rowById(result.transaction.id)).description).toBe("Mercado  da semana");
  });
});

describe("T-13 category, payment method, responsible and note", () => {
  it("AC-20 income with category DES-ALI is refused with the VL-11 message for the category and nothing is saved", async () => {
    const result = await registerTransaction(income({ categoryCode: "DES-ALI" }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.categoryCode?.message).toBe(VL_11);
    expect(await count()).toBe(0);
  });

  it("AC-22 income sent with payment method \"Pix\" is saved without payment method", async () => {
    const result = await save(income({ paymentMethod: "pix" }));
    expect((await rowById(result.transaction.id)).payment_method).toBeNull();
  });

  it("AC-23 a request without responsible is refused with \"Escolha o responsável.\" and nothing is saved", async () => {
    const result = await registerTransaction(expense({ responsible: "" }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.responsible?.message).toBe(RESPONSAVEL_VAZIO);
    expect(await count()).toBe(0);
  });

  it("AC-23 a request with the responsible field missing is refused with the same message", async () => {
    const request = expense();
    delete (request as Partial<RegisterRequest>).responsible;
    const result = await registerTransaction(request, TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.responsible?.message).toBe(RESPONSAVEL_VAZIO);
    expect(await count()).toBe(0);
  });

  it("AC-24 an empty note and a note of exactly 500 characters are both saved, the second one complete", async () => {
    const empty = await save(expense({ description: "Feira", note: "" }));
    const note500 = "x".repeat(499) + "y";
    const full = await save(
      expense({ description: "Farmácia", note: note500 }),
      brasilia("2026-11-27T12:00:30"),
    );
    expect((await rowById(empty.transaction.id)).note).toBe("");
    expect((await rowById(full.transaction.id)).note).toBe(note500);
    expect(await count()).toBe(2);
  });

  it("AC-24 a note of 501 characters is refused with the note message and nothing is saved", async () => {
    const result = await registerTransaction(expense({ note: "x".repeat(501) }), TODAY_NOON);
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.note?.message).toBe(OBSERVACAO_LONGA);
    expect(await count()).toBe(0);
  });
});

describe("T-13 server validates again", () => {
  it("AC-26 expense with amount \"0,00\" and description \"ab\" returns both messages and nothing is saved", async () => {
    const result = await registerTransaction(
      expense({ amount: "0,00", description: "ab" }),
      TODAY_NOON,
    );
    expect(result.status).toBe("invalid");
    if (result.status !== "invalid") return;
    expect(result.errors.amount?.message).toBe(VL_02);
    expect(result.errors.description?.message).toBe(VL_08);
    expect(await count()).toBe(0);
  });
});

describe("T-13 duplicates (RL-12)", () => {
  const AT_10_00_00 = brasilia("2026-11-27T10:00:00");
  const padariaOtto = () =>
    expense({ amount: "50,00", date: "27/11/2026", description: "Padaria", responsible: "otto" });

  beforeEach(async () => {
    await save(padariaOtto(), AT_10_00_00);
  });

  it("AC-27 the same expense at 10:01:59 is not saved yet and the RL-12 question is returned", async () => {
    const result = await registerTransaction(padariaOtto(), brasilia("2026-11-27T10:01:59"));
    expect(result).toEqual({ status: "duplicate", message: DUPLICADO });
    expect(await count()).toBe(1);
  });

  it("AC-27 with the user's confirmation the second one is saved with \"Despesa registrada.\"", async () => {
    const result = await save(
      { ...padariaOtto(), confirmDuplicate: true },
      brasilia("2026-11-27T10:01:59"),
    );
    expect(result.message).toBe(DESPESA_REGISTRADA);
    expect(await count()).toBe(2);
  });

  it("AC-28 without the user's confirmation nothing is saved, even when asked again", async () => {
    const first = await registerTransaction(padariaOtto(), brasilia("2026-11-27T10:01:59"));
    expect(first.status).toBe("duplicate");
    const again = await registerTransaction(
      { ...padariaOtto(), confirmDuplicate: false },
      brasilia("2026-11-27T10:01:59"),
    );
    expect(again.status).toBe("duplicate");
    expect(await count()).toBe(1);
  });

  it("AC-29 the same expense at 10:02:01 is saved directly, without the question", async () => {
    const result = await registerTransaction(padariaOtto(), brasilia("2026-11-27T10:02:01"));
    expect(result.status).toBe("saved");
    expect(await count()).toBe(2);
  });

  it("AC-29 the same expense at 10:01:00 with responsible Luana is saved directly, without the question", async () => {
    const result = await registerTransaction(
      { ...padariaOtto(), responsible: "luana" },
      brasilia("2026-11-27T10:01:00"),
    );
    expect(result.status).toBe("saved");
    expect(await count()).toBe(2);
  });

  it("AC-29 the same expense exactly 2 minutes later (10:02:00) is saved directly (RL-12: less than 2 minutes)", async () => {
    const result = await registerTransaction(padariaOtto(), brasilia("2026-11-27T10:02:00"));
    expect(result.status).toBe("saved");
    expect(await count()).toBe(2);
  });

  it("AC-32 description \"padaria \" at 10:01:00 is not saved yet and the RL-12 question is returned", async () => {
    const result = await registerTransaction(
      { ...padariaOtto(), description: "padaria " },
      brasilia("2026-11-27T10:01:00"),
    );
    expect(result).toEqual({ status: "duplicate", message: DUPLICADO });
    expect(await count()).toBe(1);
  });

  it("AC-32 description \"  PADARIA\" at 10:01:00 is not saved yet and the RL-12 question is returned", async () => {
    const result = await registerTransaction(
      { ...padariaOtto(), description: "  PADARIA" },
      brasilia("2026-11-27T10:01:00"),
    );
    expect(result).toEqual({ status: "duplicate", message: DUPLICADO });
    expect(await count()).toBe(1);
  });

  it("AC-32 description \"Padaria Central\" at 10:01:00 is saved directly, without the question", async () => {
    const result = await registerTransaction(
      { ...padariaOtto(), description: "Padaria Central" },
      brasilia("2026-11-27T10:01:00"),
    );
    expect(result.status).toBe("saved");
    expect(await count()).toBe(2);
  });
});

describe("T-13 duplicates sent in parallel (RL-12, EV-32)", () => {
  // EV-32: equal requests that reach the server at the same time. The calls are
  // started together, without awaiting each other; the database client keeps a
  // pool of connections, so they run concurrently. Repeated to catch the race.
  const AT_10_00_00 = brasilia("2026-11-27T10:00:00");
  const AT_10_01_59 = brasilia("2026-11-27T10:01:59");
  const ROUNDS = 10;
  const padariaOtto = (overrides: Partial<RegisterRequest> = {}) =>
    expense({
      amount: "50,00",
      date: "27/11/2026",
      description: "Padaria",
      responsible: "otto",
      ...overrides,
    });

  function tally(results: Awaited<ReturnType<typeof registerTransaction>>[]) {
    const saved = results.filter((r) => r.status === "saved");
    const duplicates = results.filter((r) => r.status === "duplicate");
    return { saved, duplicates };
  }

  it("AC-27 EV-32 two equal expenses sent in parallel save exactly one and the other gets the RL-12 question", async () => {
    for (let round = 0; round < ROUNDS; round++) {
      await sql`delete from transactions`;
      const results = await Promise.all([
        registerTransaction(padariaOtto(), AT_10_00_00),
        registerTransaction(padariaOtto(), AT_10_00_00),
      ]);
      const { saved, duplicates } = tally(results);
      expect(saved).toHaveLength(1);
      expect(saved[0]).toMatchObject({ message: DESPESA_REGISTRADA });
      expect(duplicates).toEqual([{ status: "duplicate", message: DUPLICADO }]);
      expect(await count()).toBe(1);
    }
  });

  it("AC-27 EV-32 five equal expenses sent in parallel save exactly one and the other four get the RL-12 question", async () => {
    for (let round = 0; round < ROUNDS; round++) {
      await sql`delete from transactions`;
      const results = await Promise.all(
        Array.from({ length: 5 }, () => registerTransaction(padariaOtto(), AT_10_00_00)),
      );
      const { saved, duplicates } = tally(results);
      expect(saved).toHaveLength(1);
      expect(duplicates).toHaveLength(4);
      for (const d of duplicates) expect(d).toEqual({ status: "duplicate", message: DUPLICADO });
      expect(await count()).toBe(1);
    }
  });

  it("AC-32 EV-32 \"Padaria\" and \"  PADARIA\" sent in parallel save exactly one and the other gets the RL-12 question", async () => {
    for (let round = 0; round < ROUNDS; round++) {
      await sql`delete from transactions`;
      const results = await Promise.all([
        registerTransaction(padariaOtto({ description: "Padaria" }), AT_10_00_00),
        registerTransaction(padariaOtto({ description: "  PADARIA" }), AT_10_00_00),
      ]);
      const { saved, duplicates } = tally(results);
      expect(saved).toHaveLength(1);
      expect(duplicates).toEqual([{ status: "duplicate", message: DUPLICADO }]);
      expect(await count()).toBe(1);
    }
  });

  it("AC-27 EV-32 two equal expenses confirmed with \"Registrar mesmo assim\" and sent in parallel are both saved with \"Despesa registrada.\"", async () => {
    for (let round = 0; round < ROUNDS; round++) {
      await sql`delete from transactions`;
      await save(padariaOtto(), AT_10_00_00);
      const results = await Promise.all([
        registerTransaction(padariaOtto({ confirmDuplicate: true }), AT_10_01_59),
        registerTransaction(padariaOtto({ confirmDuplicate: true }), AT_10_01_59),
      ]);
      const { saved, duplicates } = tally(results);
      expect(saved).toHaveLength(2);
      for (const s of saved) expect(s).toMatchObject({ message: DESPESA_REGISTRADA });
      expect(duplicates).toHaveLength(0);
      expect(await count()).toBe(3);
    }
  });
});
