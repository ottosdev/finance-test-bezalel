// Round 2 (EV-32): identical requests reaching the server at the same time.
import { captureAction, callAction, clear, count, sql, todayBr, br } from "./lib.mjs";
const DUP = "Já existe um lançamento igual registrado agora há pouco. Deseja registrar mesmo assim?";
await clear();
const action = await captureAction();
const base = { type: "expense", amount: "50,00", date: br(todayBr()), description: "Padaria", categoryCode: "DES-ALI", responsible: "otto", paymentMethod: "pix", note: "", confirmDuplicate: false };
const variants = [base, { ...base, description: "  PADARIA" }, { ...base, description: "padaria " }, base, base];

async function run(label, k, make, expectRows, expectSaved) {
  const res = [];
  let ok = true;
  for (let i = 0; i < 10; i++) {
    await clear();
    const out = await Promise.all(Array.from({ length: k }, (_, j) => callAction(action, make(j))));
    const n = await count();
    const saved = out.filter((r) => r.status === "saved").length;
    const dup = out.filter((r) => r.status === "duplicate" && r.messages.includes(DUP)).length;
    const good = n === expectRows && saved === expectSaved && saved + dup === k;
    ok &&= good;
    res.push(`${n}r/${saved}s/${dup}q`);
  }
  console.log(`${ok ? "CAUGHT " : "ESCAPED"} | ${label} | 10 tries: ${res.join(" ")}`);
}
await run("2 identical in parallel", 2, () => base, 1, 1);
await run("5 identical in parallel", 5, () => base, 1, 1);
await run("5 in parallel, 'Padaria'/'  PADARIA'/'padaria '", 5, (j) => variants[j], 1, 1);
await run("2 in parallel, different responsible (not duplicates)", 2, (j) => ({ ...base, responsible: j ? "luana" : "otto" }), 2, 2);

// confirmed ("Registrar mesmo assim") sends in parallel after an existing one: all saved
{
  const res = [];
  let ok = true;
  for (let i = 0; i < 10; i++) {
    await clear();
    await callAction(action, base);
    const out = await Promise.all([0, 1].map(() => callAction(action, { ...base, confirmDuplicate: true })));
    const n = await count();
    ok &&= n === 3 && out.every((r) => r.status === "saved");
    res.push(`${n}r/${out.map((r) => r.status).join(",")}`);
  }
  console.log(`${ok ? "CAUGHT " : "ESCAPED"} | 2 confirmed in parallel after an existing one | 10 tries: ${res.join(" ")}`);
}
await clear();
await sql.end();
