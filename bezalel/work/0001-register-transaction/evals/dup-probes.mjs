// Duplicate (RL-12) and other server probes over HTTP.
import { captureAction, callAction, clear, count, rows, sql, todayBr, br, BASE } from "./lib.mjs";
const T = todayBr();
await clear();
const action = await captureAction();
const base = { type: "expense", amount: "50,00", date: br(T), description: "Padaria", categoryCode: "DES-ALI", responsible: "otto", paymentMethod: "pix", note: "", confirmDuplicate: false };
const log = (ok, l, g) => console.log(`${ok ? "CAUGHT " : "ESCAPED"} | ${l} | ${g}`);
const DUP = "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?";

async function seq(label, second, expectDup) {
  await clear();
  const a = await callAction(action, base);
  const b = await callAction(action, { ...base, ...second });
  const n = await count();
  const ok = a.status === "saved" && (expectDup ? b.status === "duplicate" && b.messages.includes(DUP) && n === 1 : b.status === "saved" && n === 2);
  log(ok, label, `first=${a.status} second=${b.status} rows=${n}`);
}
await seq("same again", {}, true);
await seq("'padaria ' lower + trailing space", { description: "padaria " }, true);
await seq("'  PADARIA' upper + leading spaces", { description: "  PADARIA" }, true);
await seq("'Padaria Central'", { description: "Padaria Central" }, false);
await seq("responsible luana", { responsible: "luana" }, false);
await seq("other amount 50,01", { amount: "50,01" }, false);
await seq("same, different category and payment (not in RL-12 keys)", { categoryCode: "DES-LAZ", paymentMethod: "cash" }, true);
await seq("same values as income (type not in RL-12 keys)", { type: "income", categoryCode: "REC-EXT", paymentMethod: undefined }, true);

// confirm after question
await clear();
await callAction(action, base);
const q = await callAction(action, base);
const c = await callAction(action, { ...base, confirmDuplicate: true });
log(q.status === "duplicate" && c.status === "saved" && (await count()) === 2, "confirm after question (AC-27)", `q=${q.status} confirm=${c.status} rows=${await count()}`);

// confirmDuplicate as string "true" must not bypass the question
await clear();
await callAction(action, base);
const s = await callAction(action, { ...base, confirmDuplicate: "true" });
log(s.status === "duplicate" && (await count()) === 1, "confirmDuplicate:'true' (string) does not bypass", `status=${s.status} rows=${await count()}`);

// existing row registered 1:59 ago vs 2:01 ago (server clock)
for (const [secs, expectDup] of [[119, true], [121, false]]) {
  await clear();
  await sql`insert into transactions (type, amount_cents, date, description, category_code, responsible, payment_method, note, registered_at)
    values ('expense', 5000, ${T}, 'Padaria', 'DES-ALI', 'otto', 'pix', '', now() - make_interval(secs => ${secs}))`;
  const r = await callAction(action, base);
  log(expectDup ? r.status === "duplicate" : r.status === "saved", `existing registered ${secs}s ago`, `status=${r.status} rows=${await count()}`);
}

// concurrency: two identical requests at the same time (double submit seen by the server)
for (const k of [2, 5]) {
  await clear();
  const res = await Promise.all(Array.from({ length: k }, () => callAction(action, base)));
  const n = await count();
  log(n === 1, `${k} identical requests in parallel`, `statuses=${res.map((r) => r.status).join(",")} rows=${n}`);
}

// unknown type (no spec message): observe only
await clear();
const u = await callAction(action, { ...base, type: "transfer" });
console.log(`OBSERVED | type 'transfer' | http=${u.http} status=${u.status} rows=${await count()} raw=${u.raw.slice(0, 160).replace(/\n/g, " ")}`);

// month list of year 0001 after saving 01/01/0001
await clear();
const old = await callAction(action, { ...base, date: "01/01/0001" });
const page = await fetch(`${BASE}/lancamentos/0001-01`);
const html = await page.text();
console.log(`OBSERVED | list 0001-01 | save=${old.status} http=${page.status} hasRow=${html.includes("01/01/0001")} title=${/Janeiro de \d+/.exec(html)?.[0]}`);
await clear();
await sql.end();
