// Evaluator probes, demand 0006 (person views). Fake data, test database only.
// Server probes: raw HTTP GET of the server-rendered page. Screen probes: Chromium.
import { chromium } from "@playwright/test";
import postgres from "postgres";
import { existsSync } from "node:fs";

const root = new URL("../../../../", import.meta.url).pathname;
if (existsSync(root + ".env")) process.loadEnvFile(root + ".env");
const url = process.env.TEST_DATABASE_URL;
if (!url || !url.includes("_test")) throw new Error("test database only");
const sql = postgres(url, { max: 2, onnotice: () => {} });
const BASE = "http://127.0.0.1:3160";
const log = (ok, id, label, got) => console.log(`${ok ? "CAUGHT " : "ESCAPED"} | ${id} | ${label} | ${got}`);

const b = (s) => new Date(`${s}-03:00`);
async function ins(type, cents, date, desc, cat, resp, pay, at) {
  const [{ id }] = await sql`insert into transactions
    (type, amount_cents, date, description, category_code, responsible, payment_method, note, registered_at)
    values (${type}, ${cents}, ${date}, ${desc}, ${cat}, ${resp}, ${pay}, '', ${b(at)}) returning id`;
  return id;
}
async function seed(extra = false) {
  await sql`delete from transactions`;
  await ins("expense", 250000, "2026-10-10", "Aluguel", "DES-MOR", "otto", "pix", "2026-10-10T09:00:00");
  await ins("income", 800000, "2026-11-05", "Salário Otto", "REC-SAL", "otto", null, "2026-11-05T08:00:00");
  await ins("income", 750000, "2026-11-05", "Salário Luana", "REC-SAL", "luana", null, "2026-11-05T08:05:00");
  await ins("expense", 5000, "2026-11-20", "Padaria", "DES-ALI", "otto", "cash", "2026-11-20T10:30:00");
  await ins("expense", 8990, "2026-11-27", "Farmácia", "DES-SAU", "luana", "debit", "2026-11-27T09:00:00");
  await ins("expense", 123456, "2026-11-27", "Mercado da semana", "DES-ALI", "luana", "pix", "2026-11-27T11:00:00");
  if (extra) {
    // month edges (AC-05) and a description naming the other person (RL-08)
    await ins("expense", 1000, "2026-10-31", "Fim de outubro", "DES-LAZ", "otto", "pix", "2026-10-31T23:59:00");
    await ins("expense", 1100, "2026-11-01", "Início de novembro", "DES-LAZ", "otto", "pix", "2026-11-01T00:01:00");
    await ins("expense", 1200, "2026-11-30", "Fim de novembro", "DES-LAZ", "otto", "pix", "2026-11-27T12:00:00");
    await ins("expense", 1300, "2026-12-01", "Início de dezembro", "DES-LAZ", "otto", "pix", "2026-11-27T12:01:00");
    await ins("expense", 1400, "2026-11-26", "Presente para Otto", "DES-LAZ", "luana", "pix", "2026-11-26T10:00:00");
  }
}

// ---------- server-rendered HTML ----------
const strip = (s) => s.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, "").trim();
async function get(path) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  const html = await res.text();
  const pressed = [...html.matchAll(/<button[^>]*aria-pressed="true"[^>]*>([\s\S]*?)<\/button>/g)].map((m) => strip(m[1]));
  const buttons = [...html.matchAll(/<button[^>]*aria-pressed="(?:true|false)"[^>]*>([\s\S]*?)<\/button>/g)].map((m) => strip(m[1]));
  const body = /<tbody[^>]*>([\s\S]*?)<\/tbody>/.exec(html)?.[1] ?? "";
  const rows = [...body.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((m) =>
    [...m[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => strip(c[1])));
  const status = /role="status"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1];
  const links = Object.fromEntries([...html.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => [strip(m[2]), m[1].replace(/&amp;/g, "&")]));
  return { http: res.status, location: res.headers.get("location"), pressed, buttons, rows, desc: rows.map((r) => r[2]), status: status && strip(status), links };
}
const same = (a, e) => JSON.stringify(a) === JSON.stringify(e);
const CASAL = ["Mercado da semana", "Farmácia", "Padaria", "Salário Luana", "Salário Otto"];

await seed();
for (const [id, q, label] of [
  ["EV-01", "?visao=joao", "valor que não existe"],
  ["EV-02", "?visao=OTTO", "maiúsculas"],
  ["EV-03", "?visao=", "parâmetro vazio"],
  ["EV-04", "?visao=casal", "casal explícito"],
  ["EV-05", "?visao=otto&visao=luana", "parâmetro repetido"],
  ["EV-06", "?visao=otto%20", "espaço no fim"],
  ["EV-07", "?visao=%27%20OR%201%3D1--", "texto de injeção"],
  ["EV-08", "?visao=" + "x".repeat(5000), "valor de 5000 caracteres"],
]) {
  const r = await get("/lancamentos/2026-11" + q);
  const ok = r.http === 200 && same(r.pressed, ["Casal"]) && same(r.desc, CASAL) && !r.status;
  log(ok, id, label, `http ${r.http}, marcada ${JSON.stringify(r.pressed)}, ${r.rows.length} linhas, mensagem ${r.status ?? "nenhuma"}`);
}
{
  const r = await get("/lancamentos/2026-11?visao=otto&categoria=DES-ALI&tipo=income&forma=pix&total=1");
  const ok = r.http === 200 && same(r.pressed, ["Otto"]) && same(r.desc, ["Padaria", "Salário Otto"]) && same(r.buttons, ["Otto", "Luana", "Casal"]);
  log(ok, "EV-09", "parâmetros de outros filtros ignorados", `marcada ${JSON.stringify(r.pressed)}, linhas ${JSON.stringify(r.desc)}, botões ${JSON.stringify(r.buttons)}`);
}
{
  const r = await get("/?visao=otto");
  const r2 = r.location ? await get(new URL(r.location, BASE).pathname + new URL(r.location, BASE).search) : null;
  const ok = r.http === 307 && /\/lancamentos\/2026-11$/.test(r.location ?? "") && r2 && same(r2.pressed, ["Casal"]) && same(r2.desc, CASAL);
  log(ok, "EV-10", "/?visao=otto", `http ${r.http} → ${r.location}; marcada ${JSON.stringify(r2?.pressed)}, ${r2?.rows.length} linhas`);
}
{
  const o = await get("/lancamentos/2026-11?visao=otto");
  const l = await get("/lancamentos/2026-11?visao=luana");
  const c = await get("/lancamentos/2026-11");
  const sorted = (a) => [...a].sort();
  const ok = same(o.desc, ["Padaria", "Salário Otto"]) && same(l.desc, ["Mercado da semana", "Farmácia", "Salário Luana"]) &&
    same(c.desc, CASAL) && same(sorted(c.desc), sorted([...o.desc, ...l.desc])) &&
    o.rows.every((r) => r[4] === "Otto") && l.rows.every((r) => r[4] === "Luana");
  log(ok, "EV-11", "Casal = Otto + Luana, sem linhas da outra pessoa", `Otto ${JSON.stringify(o.desc)}; Luana ${JSON.stringify(l.desc)}; Casal ${c.rows.length}`);
  const lm = l.rows.find((r) => r[2] === "Mercado da semana"), cm = c.rows.find((r) => r[2] === "Mercado da semana");
  log(same(lm, cm) && same(lm, ["27/11/2026", "Despesa", "Mercado da semana", "Alimentação", "Luana", "R$ 1.234,56"]), "EV-12", "mesma linha em Luana e em Casal", `${JSON.stringify(lm)} / ${JSON.stringify(cm)}`);
}
await seed(true);
{
  const n = await get("/lancamentos/2026-11?visao=otto");
  const okN = same(n.desc, ["Fim de novembro", "Padaria", "Salário Otto", "Início de novembro"]);
  log(okN, "EV-13", "bordas do mês, novembro na visão Otto", JSON.stringify(n.desc));
  const o = await get("/lancamentos/2026-10?visao=otto");
  log(same(o.desc, ["Fim de outubro", "Aluguel"]), "EV-14", "bordas do mês, outubro na visão Otto", JSON.stringify(o.desc));
  const l = await get("/lancamentos/2026-11?visao=luana");
  const o2 = n;
  const ok = l.desc.includes("Presente para Otto") && !o2.desc.includes("Presente para Otto");
  log(ok, "EV-15", "descrição com 'Otto', responsável Luana", `Luana tem: ${l.desc.includes("Presente para Otto")}; Otto tem: ${o2.desc.includes("Presente para Otto")}`);
  const l10 = await get("/lancamentos/2026-12?visao=luana");
  log(l10.http === 200 && l10.rows.length === 0 && same(l10.pressed, ["Luana"]), "EV-16", "dezembro na visão Luana (vazia)", `http ${l10.http}, ${l10.rows.length} linhas, marcada ${JSON.stringify(l10.pressed)}`);
}
{
  const f1 = await get("/lancamentos/nova-despesa?visao=luana");
  const f2 = await get("/lancamentos/nova-receita?visao=joao");
  const f3 = await get("/lancamentos/nova-despesa?visao=otto&visao=luana");
  log(f1.links["Voltar"] === "/lancamentos/2026-11?visao=luana", "EV-17", "Voltar do formulário em Luana", f1.links["Voltar"]);
  log(f2.links["Voltar"] === "/lancamentos/2026-11" && f3.links["Voltar"] === "/lancamentos/2026-11", "EV-18", "Voltar com visao=joao e repetida", `${f2.links["Voltar"]} / ${f3.links["Voltar"]}`);
}

// ---------- screen ----------
const browser = await chromium.launch();
async function page() { return (await browser.newContext()).newPage(); }
const pressed = (p) => p.locator('button[aria-pressed="true"]').innerText();
const descs = (p) => p.locator("tbody tr td:nth-child(3)").allInnerTexts();
const statusText = async (p) => ((await p.locator('main [role="status"]').count()) ? (await p.locator('main [role="status"]').innerText()).trim() : null);
const newRow = async (p) => ((await p.locator('tbody tr[data-new="true"]').count()) ? await p.locator('tbody tr[data-new="true"] td:nth-child(3)').innerText() : null);
async function fill(p, d) {
  await p.getByLabel("Data", { exact: true }).waitFor();
  await p.waitForFunction(() => document.querySelector("input[inputmode=numeric]")?.value !== "");
  const f = (l) => p.getByLabel(l, { exact: true });
  if (d.amount !== undefined) await f("Valor").fill(d.amount);
  if (d.date !== undefined) await f("Data").fill(d.date);
  if (d.description !== undefined) await f("Descrição").fill(d.description);
  if (d.category) await f("Categoria").selectOption({ label: d.category });
  if (d.responsible) await f("Responsável").selectOption({ label: d.responsible });
  if (d.payment) await f("Forma de pagamento").selectOption({ label: d.payment });
}
const submit = (p) => p.getByRole("button", { name: "Registrar", exact: true }).click();
const settle = (p) => p.waitForTimeout(700);

// EV-19: AC-11 then reload: stays in Casal, message and highlight kept (PB-05)
await seed();
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/2026-11?visao=otto");
  await p.getByRole("link", { name: "Nova despesa" }).click();
  await fill(p, { amount: "60,00", date: "28/11/2026", description: "Cinema", category: "Lazer", responsible: "Luana", payment: "Pix" });
  await submit(p);
  await p.waitForURL(/registrado=/);
  await settle(p);
  const a = [await pressed(p), (await descs(p))[0], await newRow(p), await statusText(p), p.url()];
  await p.reload(); await settle(p);
  const c = [await pressed(p), (await descs(p))[0], await newRow(p), await statusText(p), (await descs(p)).length];
  const ok = a[0] === "Casal" && a[2] === "Cinema" && a[3] === "Despesa registrada." && c[0] === "Casal" && c[2] === "Cinema" && c[3] === "Despesa registrada." && c[4] === 6;
  log(ok, "EV-19", "AC-11 e recarregar", `antes: ${JSON.stringify(a)}; depois: ${JSON.stringify(c)}`);
  // EV-20: switch to Otto (message must go, P5), then back to Casal: message must not come back
  await p.getByRole("button", { name: "Otto", exact: true }).click(); await settle(p);
  const d = [await pressed(p), await statusText(p), await newRow(p), (await descs(p)).length];
  await p.getByRole("button", { name: "Casal", exact: true }).click(); await settle(p);
  const e = [await pressed(p), await statusText(p), await newRow(p), (await descs(p)).length];
  log(d[0] === "Otto" && !d[1] && !d[2] && d[3] === 2 && e[0] === "Casal" && !e[1] && !e[2] && e[3] === 6, "EV-20", "trocar de visão depois de registrar e voltar", `Otto: ${JSON.stringify(d)}; Casal: ${JSON.stringify(e)}`);
}

// EV-21: R3 history: Oct list → Nov list → Otto → Luana → browser back = Oct list
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/2026-10");
  await p.goto(BASE + "/lancamentos/2026-11");
  await p.getByRole("button", { name: "Otto", exact: true }).click(); await p.waitForURL(/visao=otto/);
  await p.getByRole("button", { name: "Luana", exact: true }).click(); await p.waitForURL(/visao=luana/);
  await p.goBack(); await settle(p);
  log(/\/lancamentos\/2026-10$/.test(p.url()), "EV-21", "voltar do navegador depois de duas trocas", p.url());
}

// EV-22: rapid clicks on the three buttons; final state = last click
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/2026-11");
  await p.getByRole("button", { name: "Otto", exact: true }).click({ noWaitAfter: true });
  await p.getByRole("button", { name: "Luana", exact: true }).click({ noWaitAfter: true });
  await p.getByRole("button", { name: "Otto", exact: true }).dblclick({ noWaitAfter: true });
  await p.waitForTimeout(1500);
  const r = [await pressed(p), await descs(p), p.url()];
  log(r[0] === "Otto" && same(r[1], ["Padaria", "Salário Otto"]) && /visao=otto$/.test(r[2]), "EV-22", "cliques rápidos", JSON.stringify(r));
}

// EV-23: validation error first, then fix: the view is kept (flow left halfway)
await seed();
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/2026-11?visao=luana");
  await p.getByRole("link", { name: "Nova despesa" }).click();
  await fill(p, { amount: "0,00", date: "28/11/2026", description: "Cinema", category: "Lazer", responsible: "Luana", payment: "Pix" });
  await submit(p); await settle(p);
  const stayed = /nova-despesa/.test(p.url());
  await p.getByLabel("Valor", { exact: true }).fill("60,00");
  await submit(p); await p.waitForURL(/registrado=/); await settle(p);
  const r = [stayed, await pressed(p), await descs(p), await statusText(p), await newRow(p)];
  log(stayed && r[1] === "Luana" && same(r[2], ["Cinema", "Mercado da semana", "Farmácia", "Salário Luana"]) && r[3] === "Despesa registrada." && r[4] === "Cinema", "EV-23", "erro de validação e depois gravar, em Luana", JSON.stringify(r));
}

// EV-24: reload the form halfway (Otto view), then save an Otto expense in October: Oct list in Otto
await seed();
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/2026-11?visao=otto");
  await p.getByRole("link", { name: "Nova despesa" }).click();
  await fill(p, { description: "meio" });
  await p.reload();
  await fill(p, { amount: "40,00", date: "15/10/2026", description: "Livro", category: "Lazer", responsible: "Otto", payment: "Pix" });
  await submit(p); await p.waitForURL(/registrado=/); await settle(p);
  const r = [p.url().replace(BASE, ""), await pressed(p), await descs(p), await statusText(p), await newRow(p)];
  log(/\/lancamentos\/2026-10\?visao=otto&registrado=/.test(r[0]) && r[1] === "Otto" && same(r[2], ["Livro", "Aluguel"]) && r[3] === "Despesa registrada." && r[4] === "Livro", "EV-24", "recarregar o formulário no meio e gravar em outubro", JSON.stringify(r));
}

// EV-25: income outside the view from a form with visao=joao typed in the address: back in Casal
await seed();
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/nova-receita?visao=joao");
  await fill(p, { amount: "1.000,00", date: "28/11/2026", description: "Freela", category: "Salário", responsible: "Otto" });
  await submit(p); await p.waitForURL(/registrado=/); await settle(p);
  const r = [p.url().replace(BASE, ""), await pressed(p), (await descs(p))[0], await statusText(p), await newRow(p)];
  log(/\/lancamentos\/2026-11\?registrado=\d+$/.test(r[0]) && r[1] === "Casal" && r[2] === "Freela" && r[3] === "Receita registrada." && r[4] === "Freela", "EV-25", "receita com visao=joao no endereço do formulário", JSON.stringify(r));
}

// EV-26: AC-15 on the screen, Luana expense in October from Otto view
await seed();
{
  const p = await page();
  await p.goto(BASE + "/lancamentos/2026-11?visao=otto");
  await p.getByRole("link", { name: "Nova despesa" }).click();
  await fill(p, { amount: "120,00", date: "15/10/2026", description: "Presente", category: "Lazer", responsible: "Luana", payment: "Pix" });
  await submit(p); await p.waitForURL(/registrado=/); await settle(p);
  const r = [p.url().replace(BASE, ""), await pressed(p), await descs(p), await statusText(p), await newRow(p)];
  log(/\/lancamentos\/2026-10\?registrado=\d+$/.test(r[0]) && r[1] === "Casal" && same(r[2], ["Presente", "Aluguel"]) && r[3] === "Despesa registrada." && r[4] === "Presente", "EV-26", "AC-15 na tela", JSON.stringify(r));
}

// EV-27: the database only got what was typed (the view never reaches the server)
{
  const all = await sql`select description, responsible::text as responsible from transactions order by id`;
  log(all.length === 7 && all.at(-1).description === "Presente" && all.at(-1).responsible === "luana", "EV-27", "banco depois de EV-26", JSON.stringify(all.map((r) => `${r.description}/${r.responsible}`)));
}

await browser.close();
await sql`delete from transactions`;
await sql.end();
