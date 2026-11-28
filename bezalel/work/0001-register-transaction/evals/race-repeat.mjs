import { captureAction, callAction, clear, count, sql, todayBr, br } from "./lib.mjs";
await clear();
const action = await captureAction();
const base = { type: "expense", amount: "50,00", date: br(todayBr()), description: "Padaria", categoryCode: "DES-ALI", responsible: "otto", paymentMethod: "pix", note: "", confirmDuplicate: false };
const res = [];
for (let i = 0; i < 5; i++) { await clear(); await Promise.all([callAction(action, base), callAction(action, base)]); res.push(await count()); }
console.log("rows after 2 parallel identical requests, 5 tries:", res.join(","));
await clear(); await sql.end();
