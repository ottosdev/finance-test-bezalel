import { expect, test } from "@playwright/test";
import {
  AC01,
  LABELS,
  brasilia,
  clearTransactions,
  existing,
  field,
  optionLabels,
  register,
  rows,
  selectedLabel,
  tableRows,
  trackServerCalls,
} from "./helpers";

// T-19: flow tests, happy path and options. Oracle: spec.md AC-01 to AC-07,
// AC-16 and AC-34. Texts copied from spec.md, "Mensagens e textos".

const DESPESA_REGISTRADA = "Despesa registrada.";
const RECEITA_REGISTRADA = "Receita registrada.";

test.beforeEach(async () => {
  await clearTransactions();
});

test.describe("T-19 happy path", () => {
  test("AC-01 registers an expense paid with Pix and goes to the November 2026 list", async ({
    page,
  }) => {
    const calls = trackServerCalls(page);
    await register(page, "despesa", AC01);

    // The submission reaches the server (also proves the tracker used by the "without sending" tests).
    expect(calls.count).toBe(1);
    await expect(page).toHaveURL(/\/lancamentos\/2026-11(\?|$)/);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();

    const saved = await rows();
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
      type: "expense",
      amount_cents: 123456,
      date: "2026-11-27",
      description: "Mercado da semana",
      category_code: "DES-ALI",
      responsible: "luana",
      payment_method: "pix",
      note: "",
    });
  });

  test("AC-02 registers one expense with Dinheiro and another with Débito", async ({ page }) => {
    await register(page, "despesa", {
      amount: "30,00",
      date: "27/11/2026",
      description: "Feira",
      category: "Alimentação",
      responsible: "Otto",
      payment: "Dinheiro",
    });
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();

    await register(page, "despesa", {
      amount: "45,90",
      date: "27/11/2026",
      description: "Uber",
      category: "Transporte",
      responsible: "Otto",
      payment: "Débito",
    });
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();

    const saved = await rows();
    expect(saved.map((r) => [r.description, r.payment_method])).toEqual([
      ["Feira", "cash"],
      ["Uber", "debit"],
    ]);
  });

  test("AC-03 registers an income without the payment method field", async ({ page }) => {
    await page.goto("/lancamentos/nova-receita");
    await expect(field(page, LABELS.date)).not.toHaveValue("");
    await expect(field(page, LABELS.payment)).toHaveCount(0);
    await expect(page.getByText(LABELS.payment)).toHaveCount(0);

    await register(page, "receita", {
      amount: "8.500,00",
      date: "05/11/2026",
      description: "Salário de novembro",
      category: "Salário",
      responsible: "Otto",
    });

    await expect(page).toHaveURL(/\/lancamentos\/2026-11(\?|$)/);
    await expect(page.getByText(RECEITA_REGISTRADA, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();

    const saved = await rows();
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
      type: "income",
      amount_cents: 850000,
      date: "2026-11-05",
      category_code: "REC-SAL",
      responsible: "otto",
      payment_method: null,
    });
  });
});

test.describe("T-19 initial values and options", () => {
  for (const kind of ["despesa", "receita"] as const) {
    test(`AC-04 the ${kind} form opens with today, 27/11/2026, with the browser clock fixed`, async ({
      page,
    }) => {
      await page.clock.setFixedTime(brasilia("2026-11-27T15:00:00"));
      await page.goto(`/lancamentos/nova-${kind}`);
      await expect(field(page, LABELS.date)).toHaveValue("27/11/2026");
    });

    test(`AC-05 the ${kind} form opens with the responsible empty, options exactly Otto and Luana`, async ({
      page,
    }) => {
      await page.goto(`/lancamentos/nova-${kind}`);
      await expect(field(page, LABELS.date)).not.toHaveValue("");
      const responsible = field(page, LABELS.responsible);
      await expect(responsible).toHaveValue("");
      expect(await selectedLabel(responsible)).not.toMatch(/Otto|Luana/);
      expect(await optionLabels(responsible)).toEqual(["Otto", "Luana"]);
    });
  }

  test("AC-05 either responsible can be chosen and is the one saved", async ({ page }) => {
    await register(page, "despesa", {
      amount: "10,00",
      date: "27/11/2026",
      description: "Pão",
      category: "Alimentação",
      responsible: "Otto",
      payment: "Pix",
    });
    await register(page, "receita", {
      amount: "100,00",
      date: "27/11/2026",
      description: "Freela",
      category: "Renda extra",
      responsible: "Luana",
    });
    const saved = await rows();
    expect(saved.map((r) => [r.description, r.responsible])).toEqual([
      ["Pão", "otto"],
      ["Freela", "luana"],
    ]);
  });

  test("AC-06 payment options are exactly Dinheiro, Débito and Pix, no credit card", async ({
    page,
  }) => {
    await page.goto("/lancamentos/nova-despesa");
    await expect(field(page, LABELS.date)).not.toHaveValue("");
    const payment = field(page, LABELS.payment);
    expect(await optionLabels(payment)).toEqual(["Dinheiro", "Débito", "Pix"]);
    await expect(payment.locator("option", { hasText: "Cartão de crédito" })).toHaveCount(0);
  });

  test("AC-07 the expense form shows exactly the 12 expense categories", async ({ page }) => {
    await page.goto("/lancamentos/nova-despesa");
    await expect(field(page, LABELS.date)).not.toHaveValue("");
    expect(await optionLabels(field(page, LABELS.category))).toEqual([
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

  test("AC-07 the income form shows exactly the 4 income categories", async ({ page }) => {
    await page.goto("/lancamentos/nova-receita");
    await expect(field(page, LABELS.date)).not.toHaveValue("");
    expect(await optionLabels(field(page, LABELS.category))).toEqual([
      "Salário",
      "Renda extra",
      "Rendimentos",
      "Outras receitas",
    ]);
  });
});

test.describe("T-19 past dates and another month", () => {
  const INCOME_2010 = {
    amount: "300,00",
    date: "15/03/2010",
    description: "Venda de bicicleta",
    category: "Renda extra",
    responsible: "Luana",
  };

  test("AC-16 an income dated 15/03/2010 is saved with that date", async ({ page }) => {
    await register(page, "receita", INCOME_2010);
    await expect(page.getByText(RECEITA_REGISTRADA, { exact: true })).toBeVisible();
    const saved = await rows();
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ type: "income", date: "2010-03-15" });
  });

  test("AC-34 saving the 15/03/2010 income shows the March 2010 list, without November 2026", async ({
    page,
  }) => {
    await existing({
      type: "expense",
      amountCents: 5000,
      date: "2026-11-20",
      description: "Padaria",
      categoryCode: "DES-ALI",
      responsible: "otto",
      paymentMethod: "cash",
      registeredAt: brasilia("2026-11-20T10:00:00"),
    });

    await register(page, "receita", INCOME_2010);

    await expect(page).toHaveURL(/\/lancamentos\/2010-03(\?|$)/);
    await expect(page.getByText(RECEITA_REGISTRADA, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Março de 2010" })).toBeVisible();
    const list = await tableRows(page);
    expect(list.map((r) => r[2])).toContain("Venda de bicicleta");
    expect(list.map((r) => r[2])).not.toContain("Padaria");
    for (const row of list) expect(row[0]).toMatch(/\/03\/2010$/);
  });
});
