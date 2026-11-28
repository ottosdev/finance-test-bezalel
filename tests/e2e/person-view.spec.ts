import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  LABELS,
  brasilia,
  clearTransactions,
  confirm,
  existing,
  field,
  fillForm,
  monthKey,
  tableRows,
  todayIsoBrasilia,
  type FormData,
} from "./helpers";

// 0006 T-07: flow tests of the person views "Otto", "Luana" and "Casal".
// Oracle: work/0006-filter-person-view/spec.md AC-01 to AC-15 ("Dados usados
// nos critérios", hoje 28/11/2026 in Brasília), plan.md P1 to P5 (approved
// prototype) and the plan answers R1 to R3. Texts copied from spec.md,
// "Mensagens e textos"; none is read from product code. The view buttons are
// found by their own labels (user answer of 2026-11-28: the group stays
// without an accessible name in this demand).

const VIEWS = ["Otto", "Luana", "Casal"] as const;
type ViewLabel = (typeof VIEWS)[number];
const DESPESA_REGISTRADA = "Despesa registrada.";
const RECEITA_REGISTRADA = "Receita registrada.";
const HEADERS = ["Data", "Tipo", "Descrição", "Categoria", "Responsável", "Valor"];

// The spec does not give the payment method of the entries: fake values, which
// do not change the view (RL-08 filters by the responsible only).
async function seedSpecData(): Promise<void> {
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

const AC03_ROWS = [
  ["Mercado da semana", "27/11/2026"],
  ["Farmácia", "27/11/2026"],
  ["Padaria", "20/11/2026"],
  ["Salário Luana", "05/11/2026"],
  ["Salário Otto", "05/11/2026"],
];
const AC01_ROWS = [
  ["Padaria", "20/11/2026"],
  ["Salário Otto", "05/11/2026"],
];

// Entries of the "When" steps (spec.md AC-10 to AC-15). Payment method: fake.
const CINEMA: FormData = {
  amount: "60,00",
  date: "28/11/2026",
  description: "Cinema",
  category: "Lazer",
  responsible: "Luana",
  payment: "Pix",
};
const FREELA: FormData = {
  amount: "1.000,00",
  date: "28/11/2026",
  description: "Freela",
  category: "Salário",
  responsible: "Otto",
};
const LIVRO: FormData = {
  amount: "40,00",
  date: "15/10/2026",
  description: "Livro",
  category: "Lazer",
  responsible: "Otto",
  payment: "Pix",
};
const PRESENTE: FormData = {
  amount: "120,00",
  date: "15/10/2026",
  description: "Presente",
  category: "Lazer",
  responsible: "Luana",
  payment: "Pix",
};

test.beforeEach(async () => {
  await clearTransactions();
  await seedSpecData();
});

// ---------- local helpers ----------

function viewButton(page: Page, label: ViewLabel): Locator {
  return page.getByRole("button", { name: label, exact: true });
}

/** Clicks a view and waits until it is the marked one. */
async function chooseView(page: Page, label: ViewLabel): Promise<void> {
  await viewButton(page, label).click();
  await expect(viewButton(page, label)).toHaveAttribute("aria-pressed", "true");
}

/** Exactly one view is marked, and it is `label`. */
async function expectMarked(page: Page, label: ViewLabel): Promise<void> {
  for (const v of VIEWS) {
    await expect(viewButton(page, v)).toHaveAttribute("aria-pressed", v === label ? "true" : "false");
  }
}

async function openList(page: Page, month: string): Promise<void> {
  await page.goto(`/lancamentos/${month}`);
  await expect(page.locator("table")).toBeVisible();
}

/** [description, date] of each row, top to bottom. */
async function descAndDate(page: Page): Promise<string[][]> {
  return (await tableRows(page)).map((r) => [r[2], r[0]]);
}

async function expectRows(page: Page, expected: string[][]): Promise<void> {
  await expect(page.locator("table tbody tr")).toHaveCount(expected.length);
  expect(await descAndDate(page)).toEqual(expected);
}

/** Starts a form from the list's own link (it carries the view), fills it and saves. */
async function registerFromList(
  page: Page,
  kind: "despesa" | "receita",
  data: FormData,
): Promise<void> {
  const name = kind === "despesa" ? "Nova despesa" : "Nova receita";
  await page.getByRole("link", { name, exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`/lancamentos/nova-${kind}`));
  await expect(field(page, LABELS.date)).not.toHaveValue("");
  await fillForm(page, data);
  await confirm(page);
  await expect(page).toHaveURL(/\/lancamentos\/\d{4}-\d{2}(\?|$)/);
}

/** Paints the element's background over black and returns [r, g, b]. */
async function backgroundOverBlack(el: Locator): Promise<[number, number, number]> {
  return el.evaluate((node) => {
    const color = getComputedStyle(node).backgroundColor;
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

/** The row `description` is highlighted (light orange tint) and no other row is. */
// Rows and buttons animate their colours (CSS transitions): colour checks are
// retried until the end state, never loosened.
async function expectHighlighted(page: Page, description: string): Promise<void> {
  await page.mouse.move(0, 0);
  await expect(async () => {
    const all = page.locator("table tbody tr");
    const n = await all.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const row = all.nth(i);
      const [r, g, b] = await backgroundOverBlack(row);
      if ((await row.locator("td").nth(2).innerText()).trim() === description) {
        expect(r, `row "${description}" highlighted`).toBeGreaterThan(0);
        expect(r).toBeGreaterThan(g);
        expect(g).toBeGreaterThanOrEqual(b);
      } else {
        expect([r, g, b], `row ${i} not highlighted`).toEqual([0, 0, 0]);
      }
    }
  }).toPass({ timeout: 5000 });
}

async function expectNoHighlight(page: Page): Promise<void> {
  await page.mouse.move(0, 0);
  await expect(async () => {
    const all = page.locator("table tbody tr");
    const n = await all.count();
    for (let i = 0; i < n; i++) {
      expect(await backgroundOverBlack(all.nth(i)), `row ${i} not highlighted`).toEqual([0, 0, 0]);
    }
  }).toPass({ timeout: 5000 });
}

// ---------- AC-01 to AC-15 ----------

test.describe("0006 T-07 acceptance criteria", () => {
  test("AC-01 the Otto view shows exactly Padaria and Salário Otto, no Luana entry", async ({ page }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await expectRows(page, AC01_ROWS);
    const responsibles = (await tableRows(page)).map((r) => r[4]);
    expect(responsibles).toEqual(["Otto", "Otto"]);
  });

  test("AC-02 the Luana view shows exactly Mercado da semana, Farmácia and Salário Luana, no Otto entry", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Luana");
    await expectRows(page, [
      ["Mercado da semana", "27/11/2026"],
      ["Farmácia", "27/11/2026"],
      ["Salário Luana", "05/11/2026"],
    ]);
    const responsibles = (await tableRows(page)).map((r) => r[4]);
    expect(responsibles).toEqual(["Luana", "Luana", "Luana"]);
  });

  test("AC-03 the Casal view shows the 5 entries of Otto and Luana in order", async ({ page }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await chooseView(page, "Casal");
    await expectRows(page, AC03_ROWS);
    const responsibles = (await tableRows(page)).map((r) => r[4]);
    expect(responsibles.filter((r) => r === "Otto")).toHaveLength(2);
    expect(responsibles.filter((r) => r === "Luana")).toHaveLength(3);
  });

  test("AC-04 the view changes neither the columns nor the values of a row", async ({ page }) => {
    const expected = ["27/11/2026", "Despesa", "Mercado da semana", "Alimentação", "Luana", "R$ 1.234,56"];
    const mercado = async () =>
      (await tableRows(page))
        .find((r) => r[2] === "Mercado da semana")!
        .map((c) => c.replace(/\s/g, " "));

    await openList(page, "2026-11");
    await chooseView(page, "Luana");
    expect((await page.locator("table thead th").allInnerTexts()).map((h) => h.trim())).toEqual(HEADERS);
    expect(await mercado()).toEqual(expected);

    await chooseView(page, "Casal");
    await expect(page.locator("table tbody tr")).toHaveCount(5);
    expect((await page.locator("table thead th").allInnerTexts()).map((h) => h.trim())).toEqual(HEADERS);
    expect(await mercado()).toEqual(expected);
  });

  test("AC-05 the Otto view does not mix months: Aluguel only in October", async ({ page }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await expect(page.locator("table tbody tr")).toHaveCount(2);
    await expect(page.locator("table").getByText("Aluguel")).toHaveCount(0);

    await openList(page, "2026-10");
    await chooseView(page, "Otto");
    await expectRows(page, [["Aluguel", "10/10/2026"]]);
  });

  test("AC-06 choosing Casal from Otto shows the 5 entries without leaving the list, Casal clearly marked", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await expectRows(page, AC01_ROWS);

    await chooseView(page, "Casal");
    await expect(page).toHaveURL(/\/lancamentos\/2026-11(\?|$)/);
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();
    await expectRows(page, AC03_ROWS);
    await expectMarked(page, "Casal");
  });

  test("AC-07 only the views Otto, Luana and Casal, no other filter and no totals", async ({ page }) => {
    await openList(page, "2026-11");
    const main = page.locator("main");

    // The only choices: the three views, with this spelling, plus the two actions.
    await expect(main.locator("input, select, textarea")).toHaveCount(0);
    const buttons = (await main.getByRole("button").allInnerTexts()).map((t) => t.trim());
    expect(buttons).toEqual(["Otto", "Luana", "Casal"]);
    const links = (await main.getByRole("link").allInnerTexts()).map((t) => t.trim()).sort();
    expect(links).toEqual(["Nova despesa", "Nova receita"]);
    await expect(main.getByRole("combobox")).toHaveCount(0);
    await expect(main.getByRole("checkbox")).toHaveCount(0);
    await expect(main.getByRole("radio")).toHaveCount(0);

    // No totals of income, expenses or balance: the only amounts are the rows' own.
    for (const v of VIEWS) {
      await chooseView(page, v);
      const text = await main.innerText();
      expect(text).not.toMatch(/total|saldo|receitas|despesas/i);
      const amounts = text.match(/R\$/g) ?? [];
      expect(amounts).toHaveLength(await page.locator("table tbody tr").count());
    }
  });

  test("AC-08 the Luana view in October shows only the table headers, no text, Luana still marked", async ({
    page,
  }) => {
    await openList(page, "2026-10");
    await chooseView(page, "Luana");
    await expect(page.locator("table tbody tr")).toHaveCount(0);
    expect((await page.locator("table tbody").innerText()).trim()).toBe("");
    const tableText = (await page.locator("table").innerText()).replace(/\s+/g, " ").trim();
    expect(tableText).toBe(HEADERS.join(" "));
    await expectMarked(page, "Luana");
  });

  test("AC-09 with no view chosen, / and the November 2026 list open in Casal with the 5 entries", async ({
    page,
  }) => {
    await page.goto("/");
    // spec.md: "/" leads to the current month list (today 28/11/2026 in the
    // spec data). The server uses the real clock, so compare with the current
    // month of Brasília, not a fixed "2026-11" (reviewer T-01, handoff 18).
    const current = monthKey(todayIsoBrasilia());
    await expect(page).toHaveURL(new RegExp(`/lancamentos/${current}$`));
    await expectMarked(page, "Casal");
    // The 5 entries of AC-03 are in November 2026: on "/" only while that is the current month.
    if (current === "2026-11") await expectRows(page, AC03_ROWS);

    await page.goto("/lancamentos/2026-11");
    await expectMarked(page, "Casal");
    await expectRows(page, AC03_ROWS);
  });

  test("AC-10 saving Cinema of Luana in the Luana view comes back in Luana with 4 entries, Cinema on top", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Luana");
    await registerFromList(page, "despesa", CINEMA);

    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/\/lancamentos\/2026-11\?/);
    await expectMarked(page, "Luana");
    await expectRows(page, [
      ["Cinema", "28/11/2026"],
      ["Mercado da semana", "27/11/2026"],
      ["Farmácia", "27/11/2026"],
      ["Salário Luana", "05/11/2026"],
    ]);
  });

  test("AC-11 saving Cinema of Luana in the Otto view comes back in Casal with 6 entries, Cinema highlighted", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await registerFromList(page, "despesa", CINEMA);

    await expect(page).toHaveURL(/\/lancamentos\/2026-11(\?|$)/);
    await expectMarked(page, "Casal");
    await expectRows(page, [["Cinema", "28/11/2026"], ...AC03_ROWS]);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
    await expectHighlighted(page, "Cinema");
  });

  test("AC-12 saving the income Freela of Otto in the Luana view comes back in Casal, Freela highlighted", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Luana");
    await registerFromList(page, "receita", FREELA);

    await expect(page).toHaveURL(/\/lancamentos\/2026-11(\?|$)/);
    await expectMarked(page, "Casal");
    const list = await descAndDate(page);
    expect(list[0]).toEqual(["Freela", "28/11/2026"]);
    await expect(page.getByText(RECEITA_REGISTRADA, { exact: true })).toBeVisible();
    await expectHighlighted(page, "Freela");
  });

  test("AC-13 the Otto view stays after reloading, and after saving Livro in October", async ({ page }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");

    await page.reload();
    await expect(page.getByRole("heading", { name: "Novembro de 2026" })).toBeVisible();
    await expectMarked(page, "Otto");
    await expectRows(page, AC01_ROWS);

    await registerFromList(page, "despesa", LIVRO);
    await expect(page).toHaveURL(/\/lancamentos\/2026-10\?/);
    await expect(page.getByRole("heading", { name: "Outubro de 2026" })).toBeVisible();
    await expectMarked(page, "Otto");
    await expectRows(page, [
      ["Livro", "15/10/2026"],
      ["Aluguel", "10/10/2026"],
    ]);
  });

  test("AC-14 after choosing Otto, opening the app again by / starts in Casal with the 5 entries", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await expectRows(page, AC01_ROWS);

    await page.goto("/");
    // "/" leads to the current month list with no `visao` (decision 0019); the
    // server uses the real clock (reviewer T-01, handoff 18).
    const current = monthKey(todayIsoBrasilia());
    await expect(page).toHaveURL(new RegExp(`/lancamentos/${current}$`));
    await expectMarked(page, "Casal");
    if (current === "2026-11") {
      await expectRows(page, AC03_ROWS);
    } else {
      // Outside November 2026, the 5 entries of AC-03 are not in the current
      // month: open November with the same address "/" gives, no `visao`.
      await page.goto("/lancamentos/2026-11");
      await expectMarked(page, "Casal");
      await expectRows(page, AC03_ROWS);
    }
  });

  test("AC-15 saving Presente of Luana in October from the Otto view comes back to October in Casal, highlighted", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Otto");
    await registerFromList(page, "despesa", PRESENTE);

    await expect(page).toHaveURL(/\/lancamentos\/2026-10(\?|$)/);
    await expect(page.getByRole("heading", { name: "Outubro de 2026" })).toBeVisible();
    await expectMarked(page, "Casal");
    await expectRows(page, [
      ["Presente", "15/10/2026"],
      ["Aluguel", "10/10/2026"],
    ]);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
    await expectHighlighted(page, "Presente");
  });
});

// ---------- prototype P1 to P5 (plan.md, "Protótipo") ----------

test.describe("0006 T-07 prototype", () => {
  test("P1 segmented control of three buttons, the current view in orange and the others not", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    const group = page.getByRole("group");
    await expect(group).toHaveCount(1);
    await expect(group.getByRole("button")).toHaveCount(3);

    for (const current of VIEWS) {
      await chooseView(page, current);
      await page.mouse.move(0, 0);
      await expect(async () => {
        for (const v of VIEWS) {
          const [r, g, b] = await backgroundOverBlack(viewButton(page, v));
          if (v === current) {
            // Prototype --orange: #ff6a00 (255, 106, 0).
            expect(Math.abs(r - 255), `${v} red`).toBeLessThanOrEqual(12);
            expect(Math.abs(g - 106), `${v} green`).toBeLessThanOrEqual(12);
            expect(b, `${v} blue`).toBeLessThanOrEqual(12);
          } else {
            expect([r, g, b], `${v} not orange`).toEqual([0, 0, 0]);
          }
        }
      }).toPass({ timeout: 5000 });
    }
  });

  test("P2 the views are in the order Otto, Luana, Casal", async ({ page }) => {
    await openList(page, "2026-11");
    const labels = (await page.getByRole("group").getByRole("button").allInnerTexts()).map((t) => t.trim());
    expect(labels).toEqual(["Otto", "Luana", "Casal"]);
  });

  test("P3 the control is below the title and the actions, above the table, on the left", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    const group = (await page.getByRole("group").boundingBox())!;
    const title = (await page.getByRole("heading", { name: "Novembro de 2026" }).boundingBox())!;
    const novaDespesa = (await page.getByRole("link", { name: "Nova despesa", exact: true }).boundingBox())!;
    const novaReceita = (await page.getByRole("link", { name: "Nova receita", exact: true }).boundingBox())!;
    const table = (await page.locator("table").boundingBox())!;

    expect(group.y).toBeGreaterThanOrEqual(title.y + title.height);
    expect(group.y).toBeGreaterThanOrEqual(novaDespesa.y + novaDespesa.height);
    expect(group.y).toBeGreaterThanOrEqual(novaReceita.y + novaReceita.height);
    expect(group.y + group.height).toBeLessThanOrEqual(table.y);
    // On the left: aligned with the title, left of the actions.
    expect(Math.abs(group.x - title.x)).toBeLessThanOrEqual(2);
    expect(group.x + group.width).toBeLessThan(novaDespesa.x);
  });

  test("P4 no label before the choice, and the month title is the same in every view", async ({ page }) => {
    await openList(page, "2026-11");
    const row = page.getByRole("group").locator("xpath=..");
    expect((await row.innerText()).replace(/\s+/g, " ").trim()).toBe("Otto Luana Casal");

    for (const v of VIEWS) {
      await chooseView(page, v);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Novembro de 2026");
    }
  });

  test("P5 choosing another view after saving ends the message and the highlight", async ({ page }) => {
    await openList(page, "2026-11");
    await registerFromList(page, "despesa", CINEMA);
    await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
    await expectHighlighted(page, "Cinema");

    await chooseView(page, "Luana");
    await expect(page.locator("table tbody tr").first()).toContainText("Cinema");
    await expect(page.getByText(DESPESA_REGISTRADA)).toHaveCount(0);
    await expect(page.getByRole("status")).toHaveCount(0);
    await expectNoHighlight(page);

    await chooseView(page, "Casal");
    await expect(page.getByText(DESPESA_REGISTRADA)).toHaveCount(0);
    await expectNoHighlight(page);
  });
});

// ---------- plan answers R1 to R3 (plan.md, "Cobertura das respostas do plano") ----------

test.describe("0006 T-07 plan answers", () => {
  test("R1 'Voltar' of the form opened in Luana goes back to the current month list in Luana", async ({
    page,
  }) => {
    await openList(page, "2026-11");
    await chooseView(page, "Luana");
    await page.getByRole("link", { name: "Nova despesa", exact: true }).click();
    await expect(field(page, LABELS.date)).not.toHaveValue("");

    await page.getByRole("link", { name: "Voltar", exact: true }).click();
    const current = monthKey(todayIsoBrasilia());
    await expect(page).toHaveURL(new RegExp(`/lancamentos/${current}\\?`));
    await expectMarked(page, "Luana");
    // The 3 entries of Luana are in November 2026: in the current month list
    // only while that is the current month (same fix as T-01, handoff 20 P1).
    if (current === "2026-11") {
      await expect(page.locator("table tbody tr")).toHaveCount(3);
    } else {
      await page.goto("/lancamentos/2026-11?visao=luana");
      await expectMarked(page, "Luana");
      await expect(page.locator("table tbody tr")).toHaveCount(3);
    }
  });

  test("R2 an unknown view (?visao=joao) opens in Casal, marked, with the Casal rows and no message", async ({
    page,
  }) => {
    await page.goto("/lancamentos/2026-11?visao=joao");
    await expectMarked(page, "Casal");
    await expectRows(page, AC03_ROWS);
    // Inside the screen (Next.js keeps its own route announcer, role alert, outside main).
    await expect(page.locator("main").getByRole("status")).toHaveCount(0);
    await expect(page.locator("main").getByRole("alert")).toHaveCount(0);
    // Nothing on the screen besides the title, the actions, the views and the table.
    const mainText = (await page.locator("main").innerText()).split("\n").map((l) => l.trim()).filter(Boolean);
    expect(mainText.slice(0, 6)).toEqual(["Novembro de 2026", "Nova despesa", "Nova receita", "Otto", "Luana", "Casal"]);
  });

  test("R3 after switching from Casal to Otto, going back does not return to Casal of the same list", async ({
    page,
  }) => {
    await openList(page, "2026-10");
    await openList(page, "2026-11");
    await expectMarked(page, "Casal");
    await chooseView(page, "Otto");
    await expect(page).toHaveURL(/\/lancamentos\/2026-11\?visao=otto$/);

    await page.goBack();
    await expect(page).toHaveURL(/\/lancamentos\/2026-10$/);
    await expect(page.getByRole("heading", { name: "Outubro de 2026" })).toBeVisible();
  });
});
