// Two browsers (Otto's and Luana's devices) send the same expense at the same moment.
import { chromium } from "@playwright/test";
import { clear, count, sql, BASE } from "./lib.mjs";
const browser = await chromium.launch();
const res = [];
for (let i = 0; i < 3; i++) {
  await clear();
  const pages = await Promise.all([0, 1].map(async () => (await browser.newContext()).newPage()));
  for (const p of pages) {
    await p.goto(BASE + "/lancamentos/nova-despesa");
    await p.waitForFunction(() => document.querySelector("input[inputmode=numeric]")?.value !== "");
    await p.getByLabel("Valor").fill("50,00");
    await p.getByLabel("Descrição").fill("Padaria");
    await p.getByLabel("Categoria").selectOption({ label: "Alimentação" });
    await p.getByLabel("Responsável").selectOption({ label: "Otto" });
    await p.getByLabel("Forma de pagamento").selectOption({ label: "Pix" });
  }
  await Promise.all(pages.map((p) => p.getByRole("button", { name: "Registrar", exact: true }).click()));
  await Promise.all(pages.map((p) => p.waitForTimeout(1500)));
  const urls = pages.map((p) => p.url().replace(BASE, ""));
  const asked = await Promise.all(pages.map((p) => p.getByText("Deseja registrar mesmo assim?").count()));
  res.push(`try ${i + 1}: rows=${await count()} urls=${urls.join(" , ")} questions=${asked.join(",")}`);
  for (const p of pages) await p.context().close();
}
console.log(res.join("\n"));
await clear(); await browser.close(); await sql.end();
