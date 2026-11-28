import postgres from "postgres";
import { expect, type Locator, type Page } from "@playwright/test";
import { testDatabaseUrl } from "../support/reset-test-db.ts";

// Shared helpers of the flow tests (T-19 to T-23). Only the test database is
// touched: the app under test runs with DATABASE_URL = TEST_DATABASE_URL.
// Every expected text lives in the spec files, copied from spec.md
// "Mensagens e textos" or plan.md (PB-08); none is read from product code.

export const sql = postgres(testDatabaseUrl(), { max: 1, idle_timeout: 5, onnotice: () => {} });

export type Row = {
  id: number;
  type: string;
  amount_cents: number;
  date: string; // YYYY-MM-DD
  description: string;
  category_code: string;
  responsible: string;
  payment_method: string | null;
  note: string;
};

export async function clearTransactions(): Promise<void> {
  await sql`delete from transactions`;
}

export async function rows(): Promise<Row[]> {
  return sql<Row[]>`
    select id, type::text as type, amount_cents, to_char(date, 'YYYY-MM-DD') as date,
           description, category_code, responsible::text as responsible,
           payment_method::text as payment_method, note
    from transactions order by id`;
}

export async function count(): Promise<number> {
  const [{ n }] = await sql<{ n: number }[]>`select count(*)::int as n from transactions`;
  return n;
}

export type Existing = {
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
export async function existing(t: Existing): Promise<void> {
  await sql`
    insert into transactions
      (type, amount_cents, date, description, category_code, responsible, payment_method, note, registered_at)
    values
      (${t.type}, ${t.amountCents}, ${t.date}, ${t.description}, ${t.categoryCode},
       ${t.responsible}, ${t.paymentMethod}, '', ${t.registeredAt})`;
}

/** Instant in Brasília time (UTC-3): "2026-11-27T10:00:00" → 13:00:00Z. */
export function brasilia(isoLocal: string): Date {
  return new Date(`${isoLocal}-03:00`);
}

// ---------- dates computed by the test itself (RL-03: Brasília time) ----------

/** Today in America/Sao_Paulo from the real clock, as YYYY-MM-DD. */
export function todayIsoBrasilia(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function addDaysIso(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** "2026-11-27" → "27/11/2026". */
export function br(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

const MONTHS_PT = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

/** "2026-11-27" → "Novembro de 2026" (PB-08 format). */
export function monthTitle(iso: string): string {
  const [y, m] = iso.split("-");
  return `${MONTHS_PT[Number(m) - 1]} de ${y}`;
}

/** "2026-11-27" → "2026-11". */
export function monthKey(iso: string): string {
  return iso.slice(0, 7);
}

// ---------- screen helpers ----------

export const LABELS = {
  amount: "Valor",
  date: "Data",
  description: "Descrição",
  category: "Categoria",
  responsible: "Responsável",
  payment: "Forma de pagamento",
  note: "Observação (opcional)",
} as const;

export function field(page: Page, label: string): Locator {
  return page.getByLabel(label, { exact: true });
}

/** The message attached to a field ("junto do campo"): the element its aria-describedby points to. */
export async function fieldError(page: Page, label: string): Promise<Locator> {
  const control = field(page, label);
  await expect(control).toHaveAttribute("aria-describedby", /.+/);
  const describedBy = (await control.getAttribute("aria-describedby"))!;
  return page.locator(`[id="${describedBy}"]`);
}

/** Opens a form and waits until it runs in the browser (the default date is set after mount). */
export async function openForm(page: Page, kind: "despesa" | "receita"): Promise<void> {
  await page.goto(`/lancamentos/nova-${kind}`);
  await expect(field(page, LABELS.date)).not.toHaveValue("");
}

export type FormData = {
  amount?: string;
  date?: string;
  description?: string;
  category?: string;
  responsible?: string;
  payment?: string;
  note?: string;
};

export async function fillForm(page: Page, data: FormData): Promise<void> {
  if (data.amount !== undefined) await field(page, LABELS.amount).fill(data.amount);
  if (data.date !== undefined) await field(page, LABELS.date).fill(data.date);
  if (data.description !== undefined) await field(page, LABELS.description).fill(data.description);
  if (data.category !== undefined)
    await field(page, LABELS.category).selectOption({ label: data.category });
  if (data.responsible !== undefined)
    await field(page, LABELS.responsible).selectOption({ label: data.responsible });
  if (data.payment !== undefined)
    await field(page, LABELS.payment).selectOption({ label: data.payment });
  if (data.note !== undefined) await field(page, LABELS.note).fill(data.note);
}

export async function confirm(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Registrar", exact: true }).click();
}

/** Fills, confirms and waits for the month list with the success message. */
export async function register(
  page: Page,
  kind: "despesa" | "receita",
  data: FormData,
): Promise<void> {
  await openForm(page, kind);
  await fillForm(page, data);
  await confirm(page);
  await expect(page).toHaveURL(/\/lancamentos\/\d{4}-\d{2}(\?|$)/);
}

/** Counts the form submissions that reach the server (Server Action POSTs). */
export function trackServerCalls(page: Page): { readonly count: number } {
  const state = { count: 0 };
  page.on("request", (request) => {
    if (request.method() === "POST" && request.headers()["next-action"]) state.count += 1;
  });
  return state;
}

/** Visible text of the select's chosen option. */
export async function selectedLabel(select: Locator): Promise<string> {
  return select.evaluate((el) => {
    const s = el as HTMLSelectElement;
    return s.options[s.selectedIndex]?.text ?? "";
  });
}

/** Texts of the options that carry a value (the empty "Selecione" choice left out). */
export async function optionLabels(select: Locator): Promise<string[]> {
  return select.evaluate((el) =>
    [...(el as HTMLSelectElement).options].filter((o) => o.value !== "").map((o) => o.text),
  );
}

/** Body rows of the month table, each as its cell texts. */
export async function tableRows(page: Page): Promise<string[][]> {
  return page
    .locator("table tbody tr")
    .evaluateAll((trs) =>
      trs.map((tr) => [...tr.querySelectorAll("td")].map((td) => td.innerText.trim())),
    );
}

export const AC01: FormData = {
  amount: "1.234,56",
  date: "27/11/2026",
  description: "Mercado da semana",
  category: "Alimentação",
  responsible: "Luana",
  payment: "Pix",
  note: "",
};
