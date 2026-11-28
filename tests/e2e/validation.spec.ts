import { expect, test, type Page } from "@playwright/test";
import {
  LABELS,
  addDaysIso,
  br,
  clearTransactions,
  confirm,
  count,
  field,
  fieldError,
  fillForm,
  openForm,
  rows,
  selectedLabel,
  todayIsoBrasilia,
  trackServerCalls,
  type FormData,
} from "./helpers";

// T-20: flow tests, validations in the browser. Oracle: spec.md AC-08, AC-09,
// AC-11 to AC-15, AC-17 to AC-19, AC-21, AC-23 to AC-25, AC-30, AC-31.
// Every message is copied from spec.md, "Mensagens e textos".

const DESPESA_REGISTRADA = "Despesa registrada.";
const VL_01 = "Informe o valor.";
const VL_02 = "O valor deve ser maior que zero.";
const VL_03 = "Use no máximo duas casas decimais.";
const VL_04 = "Valor acima do permitido. Confira o número digitado.";
const VL_05 = "Informe a data.";
const VL_06 = "Data inválida.";
const VL_07 = "A data não pode passar de 30 dias a partir de hoje.";
const VL_08 = "A descrição deve ter pelo menos 3 caracteres.";
const VL_09 = "A descrição deve ter no máximo 120 caracteres.";
const VL_10 = "Escolha uma categoria.";
const VL_12 = "Escolha a forma de pagamento.";
const RESPONSAVEL_VAZIO = "Escolha o responsável.";
const OBSERVACAO_LONGA = "A observação deve ter no máximo 500 caracteres.";

/** "Salvo quando dito, os campos não citados estão preenchidos com valores válidos." */
const VALID_EXPENSE: FormData = {
  amount: "50,00",
  date: "27/11/2026",
  description: "Padaria",
  category: "Alimentação",
  responsible: "Otto",
  payment: "Pix",
};

const VALID_INCOME: FormData = {
  amount: "500,00",
  date: "27/11/2026",
  description: "Freela",
  category: "Renda extra",
  responsible: "Luana",
};

test.beforeEach(async () => {
  await clearTransactions();
});

/** Confirms data that must be refused in the browser: the message is next to the field, nothing is sent nor saved. */
async function expectRefused(page: Page, label: string, text: string): Promise<void> {
  const calls = trackServerCalls(page);
  await confirm(page);
  await expect(await fieldError(page, label)).toHaveText(text);
  expect(calls.count).toBe(0);
  expect(await count()).toBe(0);
}

/** Confirms valid data: the month list shows the success message. */
async function expectSaved(page: Page): Promise<void> {
  await confirm(page);
  await expect(page.getByText(DESPESA_REGISTRADA, { exact: true })).toBeVisible();
}

test.describe("T-20 amount", () => {
  test("AC-08 an empty amount shows 'Informe o valor.' next to the amount", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, amount: "" });
    await expectRefused(page, LABELS.amount, VL_01);
  });

  for (const amount of ["0,00", "-10,00"]) {
    test(`AC-09 amount "${amount}" shows 'O valor deve ser maior que zero.'`, async ({ page }) => {
      await openForm(page, "despesa");
      await fillForm(page, { ...VALID_EXPENSE, amount });
      await expectRefused(page, LABELS.amount, VL_02);
    });
  }

  test("AC-11 amount 10,555 is refused, not rounded, with the two-decimals message", async ({
    page,
  }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, amount: "10,555" });
    await expectRefused(page, LABELS.amount, VL_03);
    await expect(field(page, LABELS.amount)).toHaveValue("10,555");
  });

  test("AC-12 amount 1.000.000,00 is saved as 100000000", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, amount: "1.000.000,00" });
    await expectSaved(page);
    expect((await rows()).map((r) => r.amount_cents)).toEqual([100000000]);
  });

  test("AC-12 amount 1.000.000,01 shows the ceiling message", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, amount: "1.000.000,01" });
    await expectRefused(page, LABELS.amount, VL_04);
  });
});

test.describe("T-20 date", () => {
  test("AC-13 an erased date shows 'Informe a data.'", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, date: "" });
    await expectRefused(page, LABELS.date, VL_05);
  });

  test("AC-14 date 31/02/2026 shows 'Data inválida.'", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, date: "31/02/2026" });
    await expectRefused(page, LABELS.date, VL_06);
  });

  test("AC-15 today + 30 days is saved", async ({ page }) => {
    const plus30 = addDaysIso(todayIsoBrasilia(), 30);
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, date: br(plus30) });
    await expectSaved(page);
    expect((await rows()).map((r) => r.date)).toEqual([plus30]);
  });

  test("AC-15 today + 31 days shows the 30-days message", async ({ page }) => {
    const plus31 = addDaysIso(todayIsoBrasilia(), 31);
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, date: br(plus31) });
    await expectRefused(page, LABELS.date, VL_07);
  });
});

test.describe("T-20 today in Brasília with the browser in UTC", () => {
  test.use({ timezoneId: "UTC" });

  test.beforeEach(async ({ page }) => {
    // 28/11/2026 02:30 UTC = 27/11/2026 23:30 in America/Sao_Paulo.
    await page.clock.setFixedTime(new Date("2026-11-28T02:30:00Z"));
  });

  test("AC-30 the expense form opens with 27/11/2026", async ({ page }) => {
    await page.goto("/lancamentos/nova-despesa");
    await expect(field(page, LABELS.date)).toHaveValue("27/11/2026");
  });

  test("AC-30 date 28/12/2026 shows the 30-days message", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, date: "28/12/2026" });
    await expectRefused(page, LABELS.date, VL_07);
  });

  test("AC-30 date 27/12/2026 is saved", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, date: "27/12/2026" });
    await expectSaved(page);
    expect((await rows()).map((r) => r.date)).toEqual(["2026-12-27"]);
  });
});

test.describe("T-20 description", () => {
  test("AC-17 description 'ab' shows the 3-characters message", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "ab" });
    await expectRefused(page, LABELS.description, VL_08);
  });

  test("AC-17 description 'abc' is saved", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "abc" });
    await expectSaved(page);
    expect((await rows()).map((r) => r.description)).toEqual(["abc"]);
  });

  test("AC-18 a 121-character description shows the 120-characters message", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "a".repeat(121) });
    await expectRefused(page, LABELS.description, VL_09);
  });

  test("AC-18 a description of exactly 120 characters is saved", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "b".repeat(120) });
    await expectSaved(page);
    expect((await rows()).map((r) => r.description)).toEqual(["b".repeat(120)]);
  });

  for (const description of ["  ab  ", "   "]) {
    test(`AC-31 description ${JSON.stringify(description)} shows the 3-characters message`, async ({
      page,
    }) => {
      await openForm(page, "despesa");
      await fillForm(page, { ...VALID_EXPENSE, description });
      await expectRefused(page, LABELS.description, VL_08);
    });
  }

  test("AC-31 120 characters plus one space at each end (122) is saved", async ({ page }) => {
    const core = "c".repeat(120);
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: ` ${core} ` });
    await expectSaved(page);
    expect((await rows()).map((r) => r.description)).toEqual([core]);
  });

  test("AC-31 ' Padaria ' is saved as 'Padaria'", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: " Padaria " });
    await expectSaved(page);
    expect((await rows()).map((r) => r.description)).toEqual(["Padaria"]);
  });

  test("AC-31 'Mercado  da semana' keeps the two inner spaces", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "Mercado  da semana" });
    await expectSaved(page);
    expect((await rows()).map((r) => r.description)).toEqual(["Mercado  da semana"]);
  });
});

test.describe("T-20 category, payment method, responsible and note", () => {
  test("AC-19 an income without category shows 'Escolha uma categoria.'", async ({ page }) => {
    await openForm(page, "receita");
    const { category: _omit, ...withoutCategory } = VALID_INCOME;
    await fillForm(page, withoutCategory);
    await expectRefused(page, LABELS.category, VL_10);
  });

  test("AC-21 an expense without payment method shows 'Escolha a forma de pagamento.'", async ({
    page,
  }) => {
    await openForm(page, "despesa");
    const { payment: _omit, ...withoutPayment } = VALID_EXPENSE;
    await fillForm(page, withoutPayment);
    await expectRefused(page, LABELS.payment, VL_12);
  });

  test("AC-23 an expense with the responsible untouched shows 'Escolha o responsável.'", async ({
    page,
  }) => {
    await openForm(page, "despesa");
    const { responsible: _omit, ...withoutResponsible } = VALID_EXPENSE;
    await fillForm(page, withoutResponsible);
    await expectRefused(page, LABELS.responsible, RESPONSAVEL_VAZIO);
  });

  test("AC-24 an empty note and a 500-character note are both saved, the second complete", async ({
    page,
  }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "Sem observação", note: "" });
    await expectSaved(page);

    const note500 = "n".repeat(500);
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, description: "Com observação", note: note500 });
    await expectSaved(page);

    expect((await rows()).map((r) => [r.description, r.note])).toEqual([
      ["Sem observação", ""],
      ["Com observação", note500],
    ]);
  });

  test("AC-24 a 501-character note shows the 500-characters message", async ({ page }) => {
    await openForm(page, "despesa");
    await fillForm(page, { ...VALID_EXPENSE, note: "n".repeat(501) });
    await expectRefused(page, LABELS.note, OBSERVACAO_LONGA);
  });
});

test.describe("T-20 all messages at once", () => {
  test("AC-25 four messages at once, each next to its field, no window, data kept", async ({
    page,
  }) => {
    let dialogs = 0;
    page.on("dialog", async (dialog) => {
      dialogs += 1;
      await dialog.dismiss();
    });
    const calls = trackServerCalls(page);

    await openForm(page, "despesa");
    await fillForm(page, {
      amount: "",
      description: "ab",
      date: "27/11/2026",
      payment: "Débito",
      note: "teste",
    });
    await confirm(page);

    await expect(await fieldError(page, LABELS.amount)).toHaveText(VL_01);
    await expect(await fieldError(page, LABELS.description)).toHaveText(VL_08);
    await expect(await fieldError(page, LABELS.category)).toHaveText(VL_10);
    await expect(await fieldError(page, LABELS.responsible)).toHaveText(RESPONSAVEL_VAZIO);

    expect(dialogs).toBe(0);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("alertdialog")).toHaveCount(0);

    await expect(field(page, LABELS.description)).toHaveValue("ab");
    await expect(field(page, LABELS.date)).toHaveValue("27/11/2026");
    expect(await selectedLabel(field(page, LABELS.payment))).toBe("Débito");
    await expect(field(page, LABELS.note)).toHaveValue("teste");

    expect(calls.count).toBe(0);
    expect(await count()).toBe(0);
  });
});
