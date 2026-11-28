// Server probes: the Server Action called over HTTP with bad input (no browser validation).
import { captureAction, callAction, clear, count, rows, sql, todayBr, addDays, br } from "./lib.mjs";

const T = todayBr();
const base = { type: "expense", amount: "50,00", date: br(T), description: "Padaria eval", categoryCode: "DES-ALI", responsible: "otto", paymentMethod: "pix", note: "", confirmDuplicate: false };
await clear();
const action = await captureAction();
const M = {
  VL01: "Informe o valor.", VL02: "O valor deve ser maior que zero.", VL03: "Use no máximo duas casas decimais.",
  VL04: "Valor acima do permitido. Confira o número digitado.", VL05: "Informe a data.", VL06: "Data inválida.",
  VL07: "A data não pode passar de 30 dias a partir de hoje.", VL08: "A descrição deve ter pelo menos 3 caracteres.",
  VL09: "A descrição deve ter no máximo 120 caracteres.", VL10: "Escolha uma categoria.",
  VL11: "Esta categoria não pode ser usada neste tipo de lançamento.", VL12: "Escolha a forma de pagamento.",
  RESP: "Escolha o responsável.", NOTE: "A observação deve ter no máximo 500 caracteres.",
};
const x = (n, c = "a") => c.repeat(n);
const emoji = (n) => "😀".repeat(n);

// [label, overrides, expectation]; expectation: {field, msg} => invalid & nothing saved; {saved: fn(row)}
const cases = [
  ["amount empty", { amount: "" }, { field: "amount", msg: M.VL01 }],
  ["amount missing key", { amount: undefined }, { field: "amount", msg: M.VL01 }],
  ["amount 0,00", { amount: "0,00" }, { field: "amount", msg: M.VL02 }],
  ["amount -10,00", { amount: "-10,00" }, { field: "amount", msg: M.VL02 }],
  ["amount -0,01", { amount: "-0,01" }, { field: "amount", msg: M.VL02 }],
  ["amount -1.000.000,01", { amount: "-1.000.000,01" }, { field: "amount", msg: M.VL02 }],
  ["amount 0,01", { amount: "0,01" }, { saved: (r) => r.amount_cents === 1 }],
  ["amount 10,555", { amount: "10,555" }, { field: "amount", msg: M.VL03 }],
  ["amount 0,001", { amount: "0,001" }, { field: "amount", msg: M.VL03 }],
  ["amount 1.000.000,00", { amount: "1.000.000,00" }, { saved: (r) => r.amount_cents === 100000000 }],
  ["amount 1.000.000,01", { amount: "1.000.000,01" }, { field: "amount", msg: M.VL04 }],
  ["amount 1000000,01", { amount: "1000000,01" }, { field: "amount", msg: M.VL04 }],
  ["amount 99999999999999999999,00", { amount: "99999999999999999999,00" }, { field: "amount", msg: M.VL04 }],
  ["amount 1234,56", { amount: "1234,56" }, { saved: (r) => r.amount_cents === 123456 }],
  ["amount 1.234,56", { amount: "1.234,56" }, { saved: (r) => r.amount_cents === 123456 }],
  ["amount abc", { amount: "abc" }, { field: "amount", msg: M.VL01 }],
  ["amount 12a", { amount: "12a" }, { field: "amount", msg: M.VL01 }],
  ["amount 1234.56", { amount: "1234.56" }, { field: "amount", msg: M.VL01 }],
  ["amount 1.23,45", { amount: "1.23,45" }, { field: "amount", msg: M.VL01 }],
  ["amount 1,234,56", { amount: "1,234,56" }, { field: "amount", msg: M.VL01 }],
  ["amount R$ 10,00", { amount: "R$ 10,00" }, { field: "amount", msg: M.VL01 }],
  ["amount 1e3", { amount: "1e3" }, { field: "amount", msg: M.VL01 }],
  ["amount number 10", { amount: 10 }, { field: "amount", msg: M.VL01 }],
  ["amount spaces", { amount: "   " }, { field: "amount", msg: M.VL01 }],
  ["date empty", { date: "" }, { field: "date", msg: M.VL05 }],
  ["date missing key", { date: undefined }, { field: "date", msg: M.VL05 }],
  ["date 31/02/2026", { date: "31/02/2026" }, { field: "date", msg: M.VL06 }],
  ["date 29/02/2025", { date: "29/02/2025" }, { field: "date", msg: M.VL06 }],
  ["date 29/02/2024 (leap)", { date: "29/02/2024" }, { saved: (r) => r.date === "2024-02-29" }],
  ["date 00/01/2026", { date: "00/01/2026" }, { field: "date", msg: M.VL06 }],
  ["date 15/13/2026", { date: "15/13/2026" }, { field: "date", msg: M.VL06 }],
  ["date 2026-11-27", { date: "2026-11-27" }, { field: "date", msg: M.VL06 }],
  ["date 1/1/2026", { date: "1/1/2026" }, { field: "date", msg: M.VL06 }],
  ["date 27-11-2026", { date: "27-11-2026" }, { field: "date", msg: M.VL06 }],
  ["date 01/01/0000", { date: "01/01/0000" }, { field: "date", msg: M.VL06 }],
  ["date number", { date: 20261127 }, { field: "date", msg: M.VL06 }],
  ["date today+30", { date: br(addDays(T, 30)) }, { saved: (r) => r.date === addDays(T, 30) }],
  ["date today+31", { date: br(addDays(T, 31)) }, { field: "date", msg: M.VL07 }],
  ["date 31/12/9999", { date: "31/12/9999" }, { field: "date", msg: M.VL07 }],
  ["date 15/03/2010 income", { type: "income", categoryCode: "REC-SAL", paymentMethod: undefined, date: "15/03/2010" }, { saved: (r) => r.date === "2010-03-15" }],
  ["date 01/01/0001 (past, no limit)", { date: "01/01/0001" }, { saved: (r) => r.date === "0001-01-01" }],
  ["desc ab", { description: "ab" }, { field: "description", msg: M.VL08 }],
  ["desc 3 spaces", { description: "   " }, { field: "description", msg: M.VL08 }],
  ["desc '  ab  '", { description: "  ab  " }, { field: "description", msg: M.VL08 }],
  ["desc empty", { description: "" }, { field: "description", msg: M.VL08 }],
  ["desc number", { description: 12345 }, { field: "description", msg: M.VL08 }],
  ["desc abc", { description: "abc" }, { saved: (r) => r.description === "abc" }],
  ["desc 120", { description: x(120) }, { saved: (r) => r.description.length === 120 }],
  ["desc 121", { description: x(121) }, { field: "description", msg: M.VL09 }],
  ["desc 1+120+1 spaces", { description: " " + x(120, "b") + " " }, { saved: (r) => r.description === x(120, "b") }],
  ["desc ' Padaria '", { description: " Padaria " }, { saved: (r) => r.description === "Padaria" }],
  ["desc middle spaces", { description: "Mercado  da semana" }, { saved: (r) => r.description === "Mercado  da semana" }],
  ["desc 120 emoji", { description: emoji(120) }, { saved: (r) => [...r.description].length === 120 }],
  ["desc 121 emoji", { description: emoji(121) }, { field: "description", msg: M.VL09 }],
  ["category empty", { categoryCode: "" }, { field: "categoryCode", msg: M.VL10 }],
  ["category missing key", { categoryCode: undefined }, { field: "categoryCode", msg: M.VL10 }],
  ["income + DES-ALI", { type: "income", categoryCode: "DES-ALI", paymentMethod: undefined }, { field: "categoryCode", msg: M.VL11 }],
  ["expense + REC-SAL", { categoryCode: "REC-SAL" }, { field: "categoryCode", msg: M.VL11 }],
  ["category nonexistent", { categoryCode: "DES-XXX" }, { field: "categoryCode", msg: M.VL11 }],
  ["category lowercase des-ali", { categoryCode: "des-ali" }, { field: "categoryCode", msg: M.VL11 }],
  ["payment empty", { paymentMethod: "" }, { field: "paymentMethod", msg: M.VL12 }],
  ["payment missing key", { paymentMethod: undefined }, { field: "paymentMethod", msg: M.VL12 }],
  ["payment credit_card", { paymentMethod: "credit_card" }, { field: "paymentMethod", msg: M.VL12 }],
  ["payment card", { paymentMethod: "card" }, { field: "paymentMethod", msg: M.VL12 }],
  ["payment 'Pix' label", { paymentMethod: "Pix" }, { field: "paymentMethod", msg: M.VL12 }],
  ["income + pix", { type: "income", categoryCode: "REC-SAL", paymentMethod: "pix" }, { saved: (r) => r.payment_method === null && r.type === "income" }],
  ["income + credit_card", { type: "income", categoryCode: "REC-SAL", paymentMethod: "credit_card" }, { saved: (r) => r.payment_method === null }],
  ["responsible empty", { responsible: "" }, { field: "responsible", msg: M.RESP }],
  ["responsible missing", { responsible: undefined }, { field: "responsible", msg: M.RESP }],
  ["responsible 'Otto'", { responsible: "Otto" }, { field: "responsible", msg: M.RESP }],
  ["responsible other", { responsible: "maria" }, { field: "responsible", msg: M.RESP }],
  ["responsible luana", { responsible: "luana" }, { saved: (r) => r.responsible === "luana" }],
  ["note 500", { note: x(500, "n") }, { saved: (r) => r.note.length === 500 }],
  ["note 501", { note: x(501, "n") }, { field: "note", msg: M.NOTE }],
  ["note 500 emoji", { note: emoji(500) }, { saved: (r) => [...r.note].length === 500 }],
  ["note 501 emoji", { note: emoji(501) }, { field: "note", msg: M.NOTE }],
  ["AC-26 0,00 + ab", { amount: "0,00", description: "ab" }, { fields: { amount: M.VL02, description: M.VL08 } }],
  ["all empty at once", { amount: "", date: "", description: "", categoryCode: "", responsible: "", paymentMethod: "", note: x(501) },
    { fields: { amount: M.VL01, date: M.VL05, description: M.VL08, categoryCode: M.VL10, responsible: M.RESP, paymentMethod: M.VL12, note: M.NOTE } }],
];

const out = [];
for (const [label, over, exp] of cases) {
  await clear();
  const arg = { ...base, ...over };
  for (const k of Object.keys(arg)) if (arg[k] === undefined) delete arg[k];
  let r;
  try { r = await callAction(action, arg); } catch (e) { r = { error: String(e) }; }
  const n = await count();
  let ok;
  let got;
  if (exp.saved) {
    const [row] = await rows();
    ok = r.status === "saved" && n === 1 && exp.saved(row);
    got = `status=${r.status} saved=${n} row=${row ? JSON.stringify({ a: row.amount_cents, d: row.date, desc: row.description.slice(0, 20), dl: [...row.description].length, pm: row.payment_method, nl: [...row.note].length }) : "-"}`;
  } else if (exp.fields) {
    ok = r.status === "invalid" && n === 0 && Object.entries(exp.fields).every(([f, m]) => r.fields[f] === m);
    got = `status=${r.status} saved=${n} fields=${JSON.stringify(r.fields)}`;
  } else {
    ok = r.status === "invalid" && n === 0 && r.fields[exp.field] === exp.msg;
    got = `http=${r.http} status=${r.status} saved=${n} ${exp.field}="${r.fields?.[exp.field]}"` + (r.status ? "" : ` raw=${r.raw?.slice(0, 200)}`);
  }
  out.push({ ok, label, got });
  console.log(`${ok ? "CAUGHT " : "ESCAPED"} | ${label} | ${got}`);
}
console.log(`\n${out.filter((o) => o.ok).length}/${out.length} as expected; today(Brasília)=${T}`);
await clear();
await sql.end();
