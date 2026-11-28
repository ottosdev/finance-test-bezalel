// Screen probes with the app running (Playwright, Chromium), against the test database.
import { chromium } from "@playwright/test";
import { clear, count, rows, sql, todayBr, addDays, br, BASE } from "./lib.mjs";
const T = todayBr();
const log = (ok, l, g) => console.log(`${ok ? "CAUGHT " : "ESCAPED"} | ${l} | ${g}`);
const browser = await chromium.launch();
let dialogs = 0;
async function newPage(opts = {}) {
  const ctx = await browser.newContext(opts);
  const p = await ctx.newPage();
  p.on("dialog", (d) => { dialogs++; d.dismiss(); });
  return p;
}
async function fillExpense(p, v) {
  await p.goto(BASE + "/lancamentos/nova-despesa");
  await p.getByLabel("Data").waitFor();
  await p.waitForFunction(() => document.querySelector("input[inputmode=numeric]")?.value !== "");
  if (v.amount !== undefined) await p.getByLabel("Valor").fill(v.amount);
  if (v.date !== undefined) await p.getByLabel("Data").fill(v.date);
  if (v.description !== undefined) await p.getByLabel("Descrição").fill(v.description);
  if (v.category) await p.getByLabel("Categoria").selectOption({ label: v.category });
  if (v.responsible) await p.getByLabel("Responsável").selectOption({ label: v.responsible });
  if (v.payment) await p.getByLabel("Forma de pagamento").selectOption({ label: v.payment });
  if (v.note !== undefined) await p.getByLabel("Observação (opcional)").fill(v.note);
}
const ok = { amount: "50,00", description: "Padaria tela", category: "Alimentação", responsible: "Otto", payment: "Pix" };
const errorText = async (p, label) => {
  const id = await p.getByLabel(label).getAttribute("id");
  const el = p.locator(`[id="${id}-error"]`);
  return (await el.count()) ? (await el.textContent()) : null;
};
const submit = (p) => p.getByRole("button", { name: "Registrar", exact: true }).click();

const p = await newPage();
// single-field validations on the screen
const single = [
  ["Valor", { amount: "" }, "Informe o valor."],
  ["Valor", { amount: "0,00" }, "O valor deve ser maior que zero."],
  ["Valor", { amount: "-10,00" }, "O valor deve ser maior que zero."],
  ["Valor", { amount: "10,555" }, "Use no máximo duas casas decimais."],
  ["Valor", { amount: "1.000.000,01" }, "Valor acima do permitido. Confira o número digitado."],
  ["Valor", { amount: "1234.56" }, "Informe o valor."],
  ["Data", { date: "" }, "Informe a data."],
  ["Data", { date: "31/02/2026" }, "Data inválida."],
  ["Data", { date: T }, "Data inválida."],
  ["Data", { date: br(addDays(T, 31)) }, "A data não pode passar de 30 dias a partir de hoje."],
  ["Descrição", { description: "  ab  " }, "A descrição deve ter pelo menos 3 caracteres."],
  ["Descrição", { description: "   " }, "A descrição deve ter pelo menos 3 caracteres."],
  ["Descrição", { description: "x".repeat(121) }, "A descrição deve ter no máximo 120 caracteres."],
  ["Categoria", { category: null }, "Escolha uma categoria."],
  ["Responsável", { responsible: null }, "Escolha o responsável."],
  ["Forma de pagamento", { payment: null }, "Escolha a forma de pagamento."],
  ["Observação (opcional)", { note: "o".repeat(501) }, "A observação deve ter no máximo 500 caracteres."],
];
await clear();
for (const [label, over, msg] of single) {
  await fillExpense(p, { ...ok, ...over });
  await submit(p);
  await p.waitForTimeout(400);
  const got = await errorText(p, label);
  const n = await count();
  log(got === msg && n === 0 && p.url().includes("nova-despesa"), `screen ${label} ${JSON.stringify(over).slice(0, 40)}`, `msg="${got}" rows=${n}`);
}

// AC-25 all at once, data kept, no dialog
await fillExpense(p, { amount: "", description: "ab", date: br(T), payment: "Débito", note: "teste" });
await submit(p); await p.waitForTimeout(400);
const msgs = await Promise.all(["Valor", "Descrição", "Categoria", "Responsável"].map((l) => errorText(p, l)));
const kept = [await p.getByLabel("Descrição").inputValue(), await p.getByLabel("Data").inputValue(), await p.getByLabel("Forma de pagamento").inputValue(), await p.getByLabel("Observação (opcional)").inputValue()];
log(msgs.every(Boolean) && kept.join("|") === `ab|${br(T)}|debit|teste` && dialogs === 0 && (await count()) === 0, "AC-25 four messages, data kept, no dialog", `msgs=${JSON.stringify(msgs)} kept=${kept.join("|")} dialogs=${dialogs}`);

// PL-01 letters do not enter when typed; pasted text shows VL-01
await p.goto(BASE + "/lancamentos/nova-despesa");
await p.getByLabel("Valor").pressSequentially("1a2b,3c4");
const typed = await p.getByLabel("Valor").inputValue();
log(typed === "12,34", "typing letters in Valor", `field="${typed}"`);
await clear();
{
  const pc = await newPage({ permissions: ["clipboard-read", "clipboard-write"] });
  await fillExpense(pc, { ...ok, amount: "" });
  await pc.evaluate(() => navigator.clipboard.writeText("12a"));
  await pc.getByLabel("Valor").focus();
  await pc.keyboard.press("ControlOrMeta+V");
  const pasted = await pc.getByLabel("Valor").inputValue();
  await submit(pc); await pc.waitForTimeout(500);
  const m = await errorText(pc, "Valor").catch(() => "(left form)");
  log(m === "Informe o valor." && (await count()) === 0, "pasted '12a' in Valor", `field="${pasted}" msg="${m}" rows=${await count()}`);
}

// income form: no payment field, only 4 categories; and 15/03/2010 goes to março de 2010
await clear();
await p.goto(BASE + "/lancamentos/nova-receita");
const hasPay = await p.getByLabel("Forma de pagamento").count();
const cats = await p.getByLabel("Categoria").locator("option").allTextContents();
await p.getByLabel("Valor").fill("100,00");
await p.getByLabel("Data").fill("15/03/2010");
await p.getByLabel("Descrição").fill("Receita antiga eval");
await p.getByLabel("Categoria").selectOption({ label: "Renda extra" });
await p.getByLabel("Responsável").selectOption({ label: "Luana" });
await submit(p);
await p.waitForURL(/registrado=/);
const body = await p.locator("body").innerText();
log(hasPay === 0 && cats.length === 5 && p.url().includes("/lancamentos/2010-03") && body.includes("Receita registrada.") && body.includes("Março de 2010"), "income 15/03/2010 → list of março de 2010", `payField=${hasPay} options=${cats.join("/")} url=${p.url().replace(BASE, "")}`);

// double click on Registrar
await clear();
await fillExpense(p, { ...ok, description: "Duplo clique eval" });
await p.getByRole("button", { name: "Registrar", exact: true }).dblclick();
await p.waitForURL(/registrado=/, { timeout: 10000 }).catch(() => {});
await p.waitForTimeout(800);
log((await count()) === 1, "double click on Registrar", `rows=${await count()} url=${p.url().replace(BASE, "")}`);

// duplicate flow on screen: question, Voltar ao formulário keeps data, reload, back after save, confirm
await clear();
await fillExpense(p, { ...ok, description: "Padaria" });
await submit(p); await p.waitForURL(/registrado=/);
await fillExpense(p, { ...ok, description: "  PADARIA" });
await submit(p); await p.waitForTimeout(600);
const question = (await p.getByRole("alert").filter({ hasText: "Deseja registrar" }).count()) ? await p.getByRole("alert").filter({ hasText: "Deseja registrar" }).textContent() : null;
await p.getByRole("button", { name: "Voltar ao formulário" }).click();
const keptDesc = await p.getByLabel("Descrição").inputValue();
log(question?.includes("Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?") && keptDesc === "  PADARIA" && (await count()) === 1, "duplicate question, Voltar ao formulário", `question=${!!question} keptDesc="${keptDesc}" rows=${await count()}`);
await submit(p); await p.waitForTimeout(600);
await p.reload(); await p.waitForTimeout(600);
log((await count()) === 1, "reload with the duplicate question open", `rows=${await count()} url=${p.url().replace(BASE, "")}`);
await fillExpense(p, { ...ok, description: "Padaria" });
await submit(p); await p.waitForTimeout(600);
await p.getByRole("button", { name: "Registrar mesmo assim" }).click();
await p.waitForURL(/registrado=/);
log((await count()) === 2 && (await p.locator("body").innerText()).includes("Despesa registrada."), "Registrar mesmo assim", `rows=${await count()}`);
// back after save, then resend the same
await p.goBack(); await p.waitForTimeout(800);
const backUrl = p.url().replace(BASE, "");
const backVals = await p.getByLabel("Descrição").inputValue().catch(() => "(no form)");
await fillExpense(p, { ...ok, description: "Padaria" });
await submit(p); await p.waitForTimeout(600);
const q2 = await p.getByRole("alert").filter({ hasText: "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?" }).count();
log(q2 === 1 && (await count()) === 2, "browser back after save, send the same again", `backUrl=${backUrl} formAfterBack="${backVals}" question=${q2} rows=${await count()}`);

// browser in a far time zone: default date is still today in Brasília
for (const tz of ["Pacific/Kiritimati", "Pacific/Pago_Pago"]) {
  const q = await newPage({ timezoneId: tz });
  await q.goto(BASE + "/lancamentos/nova-despesa");
  await q.waitForFunction(() => document.querySelector("input[inputmode=numeric]")?.value !== "");
  const d = await q.getByLabel("Data").inputValue();
  log(d === br(T), `default date with browser in ${tz}`, `date=${d} expected=${br(T)}`);
}

// responsible opens empty; options
await p.goto(BASE + "/lancamentos/nova-despesa");
const resp = await p.getByLabel("Responsável").inputValue();
const respOpts = await p.getByLabel("Responsável").locator("option").allTextContents();
const payOpts = await p.getByLabel("Forma de pagamento").locator("option").allTextContents();
log(resp === "" && respOpts.join("/") === "Selecione/Otto/Luana" && payOpts.join("/") === "Selecione/Dinheiro/Débito/Pix", "responsible empty; options", `resp="${resp}" ${respOpts.join("/")} | ${payOpts.join("/")}`);

await clear();
await browser.close();
await sql.end();
