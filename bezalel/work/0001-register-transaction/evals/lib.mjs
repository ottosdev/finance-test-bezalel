// Evaluator probe helpers (demand 0001). Fake data only; test database only.
import { chromium } from "@playwright/test";
import postgres from "postgres";
import { existsSync } from "node:fs";

const root = new URL("../../../../", import.meta.url).pathname;
if (existsSync(root + ".env")) process.loadEnvFile(root + ".env");
const url = process.env.TEST_DATABASE_URL;
if (!url || !url.includes("_test")) throw new Error("test database only");
export const sql = postgres(url, { max: 2, onnotice: () => {} });
export const BASE = "http://127.0.0.1:3150";

export async function clear() {
  await sql`delete from transactions`;
}
export async function count() {
  const [{ n }] = await sql`select count(*)::int as n from transactions`;
  return n;
}
export async function rows() {
  return sql`select id, type::text as type, amount_cents, to_char(date,'YYYY-MM-DD') as date,
    description, category_code, responsible::text as responsible,
    payment_method::text as payment_method, note from transactions order by id`;
}

export function todayBr() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}
export function addDays(iso, n) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function br(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** Opens the browser and captures the Server Action id and headers from one real submit. */
export async function captureAction() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let captured = null;
  page.on("request", (req) => {
    const h = req.headers();
    if (req.method() === "POST" && h["next-action"]) captured = { headers: h, body: req.postData() };
  });
  await page.goto(BASE + "/lancamentos/nova-despesa");
  await page.getByLabel("Valor").fill("1,23");
  await page.getByLabel("Descrição").fill("captura eval");
  await page.getByLabel("Categoria").selectOption({ label: "Lazer" });
  await page.getByLabel("Responsável").selectOption({ label: "Otto" });
  await page.getByLabel("Forma de pagamento").selectOption({ label: "Pix" });
  await page.getByRole("button", { name: "Registrar" }).click();
  await page.waitForURL(/registrado=/);
  await browser.close();
  return captured;
}

/** Calls the Server Action over HTTP, as any client could, with a raw argument. */
export async function callAction(action, arg) {
  const headers = {
    "next-action": action.headers["next-action"],
    "content-type": "text/plain;charset=UTF-8",
    accept: "text/x-component",
  };
  if (action.headers["next-router-state-tree"])
    headers["next-router-state-tree"] = action.headers["next-router-state-tree"];
  const res = await fetch(BASE + "/lancamentos/nova-despesa", {
    method: "POST",
    headers,
    body: JSON.stringify([arg]),
  });
  const text = await res.text();
  const status = /"status":"(\w+)"/.exec(text)?.[1] ?? null;
  const messages = [...text.matchAll(/"message":"([^"]+)"/g)].map((m) => m[1]);
  const fields = {};
  for (const m of text.matchAll(/"(amount|date|description|categoryCode|responsible|paymentMethod|note)":\{"id":"[^"]+","message":"([^"]+)"/g))
    fields[m[1]] = m[2];
  return { http: res.status, status, messages, fields, raw: text.slice(0, 400) };
}
