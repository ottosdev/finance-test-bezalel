import { expect, test, type Page } from "@playwright/test";
import {
  LABELS,
  clearTransactions,
  confirm,
  count,
  field,
  fillForm,
  openForm,
  register,
  rows,
  selectedLabel,
  type FormData,
} from "./helpers";

// T-21: flow tests, duplicate. Oracle: spec.md AC-27, AC-28, AC-29, AC-32 and
// RL-12. The time limits (1:59, 2:00, 2:01) are covered in T-13; here the
// second entry comes right after the first. Texts copied from spec.md.

const DESPESA_REGISTRADA = "Despesa registrada.";
const DUPLICADO =
  "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?";

/** The expense of AC-27: "50,00", 27/11/2026, "Padaria", Otto. */
const PADARIA: FormData = {
  amount: "50,00",
  date: "27/11/2026",
  description: "Padaria",
  category: "Alimentação",
  responsible: "Otto",
  payment: "Dinheiro",
};

test.beforeEach(async ({ page }) => {
  await clearTransactions();
  await register(page, "despesa", PADARIA);
  await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
  expect(await count()).toBe(1);
});

/** The duplicate question: a box inside the form (PB-08) with the RL-12 text. */
function question(page: Page) {
  return page.locator("form").getByRole("alert");
}

async function repeat(page: Page, data: FormData): Promise<void> {
  await openForm(page, "despesa");
  await fillForm(page, data);
  await confirm(page);
}

test("AC-27 repeating the expense right away asks the RL-12 question and saves nothing yet", async ({
  page,
}) => {
  await repeat(page, PADARIA);
  await expect(question(page)).toContainText(DUPLICADO);
  await expect(page).toHaveURL(/\/lancamentos\/nova-despesa$/);
  expect(await count()).toBe(1);
});

test("AC-27 'Registrar mesmo assim' saves the second one and shows 'Despesa registrada.'", async ({
  page,
}) => {
  await repeat(page, PADARIA);
  await expect(question(page)).toContainText(DUPLICADO);
  await question(page).getByRole("button", { name: "Registrar mesmo assim" }).click();

  await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
  const saved = await rows();
  expect(saved).toHaveLength(2);
  expect(saved.map((r) => r.description)).toEqual(["Padaria", "Padaria"]);
});

test("AC-28 'Voltar ao formulário' saves nothing and keeps the typed data", async ({ page }) => {
  await repeat(page, PADARIA);
  await expect(question(page)).toContainText(DUPLICADO);
  await question(page).getByRole("button", { name: "Voltar ao formulário" }).click();

  await expect(question(page)).toHaveCount(0);
  await expect(page).toHaveURL(/\/lancamentos\/nova-despesa$/);
  await expect(page.getByRole("button", { name: "Registrar", exact: true })).toBeVisible();
  await expect(field(page, LABELS.amount)).toHaveValue("50,00");
  await expect(field(page, LABELS.date)).toHaveValue("27/11/2026");
  await expect(field(page, LABELS.description)).toHaveValue("Padaria");
  expect(await selectedLabel(field(page, LABELS.category))).toBe("Alimentação");
  expect(await selectedLabel(field(page, LABELS.responsible))).toBe("Otto");
  expect(await selectedLabel(field(page, LABELS.payment))).toBe("Dinheiro");
  expect(await count()).toBe(1);
});

test("AC-29 the same expense with responsible Luana is saved directly, without the question", async ({
  page,
}) => {
  await repeat(page, { ...PADARIA, responsible: "Luana" });
  await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
  await expect(page.getByText(DUPLICADO)).toHaveCount(0);
  expect((await rows()).map((r) => r.responsible)).toEqual(["otto", "luana"]);
});

for (const description of ["padaria ", "  PADARIA"]) {
  test(`AC-32 description ${JSON.stringify(description)} asks the duplicate question`, async ({
    page,
  }) => {
    await repeat(page, { ...PADARIA, description });
    await expect(question(page)).toContainText(DUPLICADO);
    expect(await count()).toBe(1);
  });
}

test("AC-32 'Padaria Central' is saved directly, without the question", async ({ page }) => {
  await repeat(page, { ...PADARIA, description: "Padaria Central" });
  await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
  await expect(page.getByText(DUPLICADO)).toHaveCount(0);
  expect(await count()).toBe(2);
});
