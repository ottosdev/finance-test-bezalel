import { captureAction, callAction, clear, rows, sql, todayBr, br } from "./lib.mjs";
await clear();
const a = await captureAction();
console.log(JSON.stringify({ action: a.headers["next-action"], body: a.body }, null, 1));
const r = await callAction(a, { type: "expense", amount: "0,00", date: br(todayBr()), description: "ab", categoryCode: "DES-LAZ", responsible: "otto", paymentMethod: "pix", note: "", confirmDuplicate: false });
console.log(r);
console.log(await rows());
await sql.end();
