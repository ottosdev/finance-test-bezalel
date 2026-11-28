import { expect, test } from "@playwright/test";
import { AC01, brasilia, clearTransactions, existing, register, tableRows } from "./helpers";

// T-22: flow tests, month list. Oracle: spec.md AC-33 and AC-35. The "já
// existem" entries are written straight into the test database with their
// registration instants; the AC-01 expense goes through the form.

const DESPESA_REGISTRADA = "Despesa registrada.";

test.beforeEach(async () => {
  await clearTransactions();
});

test.describe("T-22 AC-33", () => {
  test.beforeEach(async () => {
    await existing({
      type: "income",
      amountCents: 800000,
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
      paymentMethod: "cash",
      registeredAt: brasilia("2026-11-20T10:00:00"),
    });
  });

  test("AC-33 after saving AC-01 the November 2026 list has exactly the two entries, in order", async ({
    page,
  }) => {
    await register(page, "despesa", AC01);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();

    const list = await tableRows(page);
    expect(list.map((r) => [r[2], r[0]])).toEqual([
      ["Mercado da semana", "27/11/2026"],
      ["Padaria", "20/11/2026"],
    ]);
    await expect(page.getByText("Salário de outubro")).toHaveCount(0);
  });

  test("AC-33 each row shows date, type, description, category, responsible and value", async ({
    page,
  }) => {
    await register(page, "despesa", AC01);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();

    const headers = await page.locator("table thead th").allInnerTexts();
    expect(headers.map((h) => h.trim())).toEqual([
      "Data",
      "Tipo",
      "Descrição",
      "Categoria",
      "Responsável",
      "Valor",
    ]);
    const list = await tableRows(page);
    expect(list[0].map((c) => c.replace(/\s/g, " "))).toEqual([
      "27/11/2026",
      "Despesa",
      "Mercado da semana",
      "Alimentação",
      "Luana",
      "R$ 1.234,56",
    ]);
  });

  // 0006 T-08: the 0001 check "no Otto/Luana/Casal views and no filters" was
  // replaced by AC-07 of 0006 (work/0006-filter-person-view/spec.md): the
  // three views are now the only filter of the list, and there are no totals.
  test("AC-07 0006 the list offers only the Otto, Luana and Casal views, no other filter and no totals", async ({
    page,
  }) => {
    await register(page, "despesa", AC01);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();

    const main = page.locator("main");
    await expect(main.locator("input, select, textarea")).toHaveCount(0);
    const buttons = (await main.getByRole("button").allInnerTexts()).map((c) => c.trim());
    expect(buttons).toEqual(["Otto", "Luana", "Casal"]);
    const links = (await main.getByRole("link").allInnerTexts()).map((c) => c.trim()).sort();
    expect(links).toEqual(["Nova despesa", "Nova receita"]);

    const text = await main.innerText();
    expect(text).not.toMatch(/total|saldo|receitas|despesas/i);
    expect(text.match(/R\$/g) ?? []).toHaveLength(await page.locator("table tbody tr").count());
  });
});

test.describe("T-22 AC-35", () => {
  test("AC-35 most recent date first, then the last registered first", async ({ page }) => {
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
      amountCents: 8740,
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
      paymentMethod: "cash",
      registeredAt: brasilia("2026-11-27T10:30:00"),
    });

    await register(page, "despesa", AC01);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();

    const list = await tableRows(page);
    expect(list.map((r) => [r[2], r[0]])).toEqual([
      ["Mercado da semana", "27/11/2026"],
      ["Farmácia", "27/11/2026"],
      ["Padaria", "20/11/2026"],
      ["Salário de novembro", "05/11/2026"],
    ]);
  });
});
