import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  AC01,
  LABELS,
  brasilia,
  clearTransactions,
  confirm,
  count,
  existing,
  field,
  fieldError,
  fillForm,
  monthKey,
  monthTitle,
  openForm,
  register,
  rows,
  tableRows,
  todayIsoBrasilia,
  trackServerCalls,
} from "./helpers";

// T-23: flow tests of the approved prototype behaviours without an AC.
// Oracle: plan.md PB-01 to PB-08 and PL-01, tied to prototype/index.html
// (approved 2026-11-27). Messages copied from spec.md, "Mensagens e textos".

const DESPESA_REGISTRADA = "Despesa registrada.";
const RECEITA_REGISTRADA = "Receita registrada.";
const DUPLICADO =
  "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?";
const VL_01 = "Informe o valor.";
const VL_06 = "Data inválida.";

const HEADERS = ["Data", "Tipo", "Descrição", "Categoria", "Responsável", "Valor"];

test.beforeEach(async () => {
  await clearTransactions();
});

/** The list is in the current month of Brasília time. */
function currentMonthPath(): RegExp {
  return new RegExp(`/lancamentos/${monthKey(todayIsoBrasilia())}$`);
}

/** Paints a CSS color over black on a canvas and returns the resulting [r, g, b]. */
async function backgroundOverBlack(row: Locator): Promise<[number, number, number]> {
  return row.evaluate((el) => {
    const color = getComputedStyle(el).backgroundColor;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b] as [number, number, number];
  });
}

async function seedPadaria(): Promise<void> {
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
}

function successBanner(page: Page): Locator {
  return page.getByText(DESPESA_REGISTRADA, { exact: true });
}

test.describe("T-23 list", () => {
  test("PB-01 opening / lands on the current month list, actions on top, no success message", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(currentMonthPath());
    await expect(page.getByRole("heading", { name: monthTitle(todayIsoBrasilia()) })).toBeVisible();

    const novaDespesa = page.getByRole("link", { name: "Nova despesa", exact: true });
    const novaReceita = page.getByRole("link", { name: "Nova receita", exact: true });
    await expect(novaDespesa).toBeVisible();
    await expect(novaReceita).toBeVisible();
    const tableTop = (await page.locator("table").boundingBox())!.y;
    expect((await novaDespesa.boundingBox())!.y).toBeLessThan(tableTop);
    expect((await novaReceita.boundingBox())!.y).toBeLessThan(tableTop);

    await expect(page.getByText(DESPESA_REGISTRADA)).toHaveCount(0);
    await expect(page.getByText(RECEITA_REGISTRADA)).toHaveCount(0);
    await expect(page.getByRole("status")).toHaveCount(0);
  });

  test("PB-02 a month without entries shows only the table headers, no text", async ({ page }) => {
    await page.goto("/lancamentos/2026-11");
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();
    const headers = await page.locator("table thead th").allInnerTexts();
    expect(headers.map((h) => h.trim())).toEqual(HEADERS);
    await expect(page.locator("table tbody tr")).toHaveCount(0);
    expect((await page.locator("table tbody").innerText()).trim()).toBe("");
    // Nothing in the table card besides the headers.
    const tableText = (await page.locator("table").innerText()).replace(/\s+/g, " ").trim();
    expect(tableText).toBe(HEADERS.join(" "));
  });

  test("PB-05 the success message stays after interacting with the list and reloading", async ({
    page,
  }) => {
    await seedPadaria();
    await register(page, "despesa", AC01);
    await expect(successBanner(page)).toBeVisible();

    await page.locator("table tbody tr").nth(1).click();
    await page.locator("table thead").hover();
    await page.mouse.wheel(0, 300);
    await expect(successBanner(page)).toBeVisible();

    await page.reload();
    await expect(successBanner(page)).toBeVisible();
  });

  test("PB-05 the success message ends on 'Nova despesa' and does not come back on going back", async ({
    page,
  }) => {
    await register(page, "despesa", AC01);
    await expect(successBanner(page)).toBeVisible();

    await page.getByRole("link", { name: "Nova despesa", exact: true }).click();
    await expect(page).toHaveURL(/\/lancamentos\/nova-despesa$/);
    await expect(field(page, LABELS.date)).not.toHaveValue("");

    await page.goBack();
    await expect(page).toHaveURL(/\/lancamentos\/2026-11/);
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();
    await expect(page.locator("table tbody tr")).toHaveCount(1);
    await expect(successBanner(page)).toHaveCount(0);
  });

  test("PB-05 the success message ends on 'Nova receita' and does not come back on going back", async ({
    page,
  }) => {
    await register(page, "despesa", AC01);
    await expect(successBanner(page)).toBeVisible();

    await page.getByRole("link", { name: "Nova receita", exact: true }).click();
    await expect(page).toHaveURL(/\/lancamentos\/nova-receita$/);
    await expect(field(page, LABELS.date)).not.toHaveValue("");

    await page.goBack();
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();
    await expect(page.locator("table tbody tr")).toHaveCount(1);
    await expect(successBanner(page)).toHaveCount(0);
  });

  test("PB-06 the new row has a light orange background and the others do not", async ({
    page,
  }) => {
    await seedPadaria();
    await register(page, "despesa", AC01);
    await expect(successBanner(page)).toBeVisible();
    await page.mouse.move(0, 0);

    const list = page.locator("table tbody tr");
    await expect(list).toHaveCount(2);
    await expect(list.nth(0)).toContainText("Mercado da semana");

    const [r, g, b] = await backgroundOverBlack(list.nth(0));
    // Prototype: rgba(255,106,0,.05), a light orange tint (red > green > blue, not opaque).
    expect(r).toBeGreaterThan(0);
    expect(r).toBeGreaterThan(g);
    expect(g).toBeGreaterThanOrEqual(b);
    expect(r).toBeLessThan(64);

    expect(await backgroundOverBlack(list.nth(1))).toEqual([0, 0, 0]);
  });

  test("PB-06 the highlight ends with the success message", async ({ page }) => {
    await register(page, "despesa", AC01);
    await page.getByRole("link", { name: "Nova despesa", exact: true }).click();
    await expect(field(page, LABELS.date)).not.toHaveValue("");
    await page.goBack();
    await expect(page.locator("table tbody tr")).toHaveCount(1);
    await expect(successBanner(page)).toHaveCount(0);
    await page.mouse.move(0, 0);
    expect(await backgroundOverBlack(page.locator("table tbody tr").first())).toEqual([0, 0, 0]);
  });
});

test.describe("T-23 form", () => {
  test("PB-03 'Voltar' with filled fields saves nothing, does not ask, and goes to the current month list", async ({
    page,
  }) => {
    let dialogs = 0;
    page.on("dialog", async (dialog) => {
      dialogs += 1;
      await dialog.dismiss();
    });
    const calls = trackServerCalls(page);

    await openForm(page, "despesa");
    await fillForm(page, AC01);
    await page.getByRole("link", { name: "Voltar", exact: true }).click();

    await expect(page).toHaveURL(currentMonthPath());
    await expect(page.locator("table tbody tr")).toHaveCount(0);
    expect(dialogs).toBe(0);
    expect(calls.count).toBe(0);
    expect(await count()).toBe(0);
  });

  for (const amount of ["1234,56", "1.234,56"]) {
    test(`PB-04 amount "${amount}" is saved as R$ 1.234,56`, async ({ page }) => {
      await register(page, "despesa", { ...AC01, amount });
      await expect(successBanner(page)).toBeVisible();
      expect((await rows()).map((r) => r.amount_cents)).toEqual([123456]);
      const list = await tableRows(page);
      expect(list[0][5].replace(/\s/g, " ")).toBe("R$ 1.234,56");
    });
  }

  test("PB-04 'R$' is only a label outside the amount field", async ({ page }) => {
    await openForm(page, "despesa");
    const amount = field(page, LABELS.amount);
    await expect(amount).toHaveValue("");
    const wrapper = amount.locator("xpath=..");
    await expect(wrapper).toContainText("R$");
    await amount.fill("50,00");
    await expect(amount).toHaveValue("50,00");
  });

  for (const amount of ["1.23,45", "1234.56"]) {
    test(`PL-01 amount "${amount}" shows 'Informe o valor.' next to the amount, without sending`, async ({
      page,
    }) => {
      const calls = trackServerCalls(page);
      await openForm(page, "despesa");
      await fillForm(page, { ...AC01, amount });
      await confirm(page);
      await expect(await fieldError(page, LABELS.amount)).toHaveText(VL_01);
      expect(calls.count).toBe(0);
      expect(await count()).toBe(0);
    });
  }

  test("PL-01 letters do not enter the amount field while typing", async ({ page }) => {
    await openForm(page, "despesa");
    const amount = field(page, LABELS.amount);
    await amount.pressSequentially("12abc,5x0R$");
    await expect(amount).toHaveValue("12,50");
    await amount.fill("");
    await amount.pressSequentially("-1.234,56");
    await expect(amount).toHaveValue("-1.234,56");
  });

  test("PB-07 the date is typed as dd/mm/aaaa and 31/02/2026 shows 'Data inválida.' without sending", async ({
    page,
  }) => {
    const calls = trackServerCalls(page);
    await openForm(page, "despesa");
    await expect(field(page, LABELS.date)).toHaveValue(/^\d{2}\/\d{2}\/\d{4}$/);
    await fillForm(page, { ...AC01, date: "" });
    await field(page, LABELS.date).pressSequentially("31/02/2026");
    await expect(field(page, LABELS.date)).toHaveValue("31/02/2026");
    await confirm(page);
    await expect(await fieldError(page, LABELS.date)).toHaveText(VL_06);
    expect(calls.count).toBe(0);
    expect(await count()).toBe(0);
  });
});

test.describe("T-23 labels, titles and buttons", () => {
  test("PB-08 the expense form shows the prototype labels, 'Selecione' and the buttons", async ({
    page,
  }) => {
    await openForm(page, "despesa");
    await expect(page.getByRole("heading", { name: "Nova despesa", exact: true })).toBeVisible();
    for (const label of Object.values(LABELS)) {
      await expect(field(page, label)).toBeVisible();
    }
    for (const label of [LABELS.category, LABELS.responsible, LABELS.payment]) {
      await expect(field(page, label).locator("option").first()).toHaveText("Selecione");
    }
    // Responsável is a selection list.
    expect(await field(page, LABELS.responsible).evaluate((el) => el.tagName)).toBe("SELECT");
    await expect(page.getByRole("button", { name: "Registrar", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voltar", exact: true })).toBeVisible();
  });

  test("PB-08 the income form shows the same labels without 'Forma de pagamento'", async ({
    page,
  }) => {
    await openForm(page, "receita");
    await expect(page.getByRole("heading", { name: "Nova receita", exact: true })).toBeVisible();
    for (const label of Object.values(LABELS)) {
      if (label === LABELS.payment) continue;
      await expect(field(page, label)).toBeVisible();
    }
    await expect(field(page, LABELS.payment)).toHaveCount(0);
    for (const label of [LABELS.category, LABELS.responsible]) {
      await expect(field(page, label).locator("option").first()).toHaveText("Selecione");
    }
    await expect(page.getByRole("button", { name: "Registrar", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voltar", exact: true })).toBeVisible();
  });

  test("PB-08 the duplicate question is a box inside the form with its two buttons, no window", async ({
    page,
  }) => {
    let dialogs = 0;
    page.on("dialog", async (dialog) => {
      dialogs += 1;
      await dialog.dismiss();
    });
    await register(page, "despesa", AC01);
    await openForm(page, "despesa");
    await fillForm(page, AC01);
    await confirm(page);

    const box = page.locator("form").getByRole("alert");
    await expect(box).toContainText(DUPLICADO);
    await expect(box.getByRole("button", { name: "Registrar mesmo assim", exact: true })).toBeVisible();
    await expect(box.getByRole("button", { name: "Voltar ao formulário", exact: true })).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(dialogs).toBe(0);
  });

  test("PB-08 the month title reads 'Novembro de 2026' and the columns are Data, Tipo, Descrição, Categoria, Responsável, Valor", async ({
    page,
  }) => {
    await page.goto("/lancamentos/2026-11");
    await expect(page.getByRole("heading", { name: "Novembro de 2026", exact: true })).toBeVisible();
    const headers = await page.locator("table thead th").allInnerTexts();
    expect(headers.map((h) => h.trim())).toEqual(HEADERS);
  });

  test("PB-08 income and expense differ only by the Tipo column", async ({ page }) => {
    await existing({
      type: "income",
      amountCents: 5000,
      date: "2026-11-21",
      description: "Venda",
      categoryCode: "REC-EXT",
      responsible: "otto",
      paymentMethod: null,
      registeredAt: brasilia("2026-11-21T10:00:00"),
    });
    await seedPadaria();
    await page.goto("/lancamentos/2026-11");
    await page.mouse.move(0, 0);

    const list = await tableRows(page);
    expect(list.map((r) => r[1])).toEqual(["Receita", "Despesa"]);
    // Same value format, no sign or colour by type.
    expect(list.map((r) => r[5].replace(/\s/g, " "))).toEqual(["R$ 50,00", "R$ 50,00"]);

    const styles = await page.locator("table tbody tr").evaluateAll((trs) =>
      trs.map((tr) => {
        const cells = [tr, ...tr.querySelectorAll("td")];
        return cells.map((el) => {
          const s = getComputedStyle(el);
          return [s.color, s.backgroundColor, s.fontWeight, s.fontStyle].join("|");
        });
      }),
    );
    expect(styles[0]).toEqual(styles[1]);
  });
});
