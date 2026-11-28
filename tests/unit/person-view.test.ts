import { describe, expect, it } from "vitest";
import {
  PERSON_VIEWS,
  monthListHref,
  parsePersonView,
  viewAfterRegister,
  viewHref,
  viewIncludes,
  type PersonView,
} from "@/domain/transactions/person-view";

// T-02 (demand 0006): unit tests of the person views module.
// Oracle: spec.md of 0006 (AC-01 to AC-03, AC-07, AC-09 to AC-12, AC-14,
// AC-15, "Mensagens e textos"), the prototype answer P2 (order "Otto",
// "Luana", "Casal") and the plan answers R1 and R2 (request.md, 2026-11-28).
// Addresses follow decision 0019: `visao=otto` or `visao=luana`; "Casal" is
// the address without the parameter.

/** The rows of the spec data ("Dados usados nos critérios") for November 2026, as (description, responsible). */
const NOVEMBER = [
  { description: "Mercado da semana", responsible: "luana" },
  { description: "Farmácia", responsible: "luana" },
  { description: "Padaria", responsible: "otto" },
  { description: "Salário Luana", responsible: "luana" },
  { description: "Salário Otto", responsible: "otto" },
] as const;

/** The label the screen shows for a view, read from PERSON_VIEWS (reviewer C-02, handoff 18). */
function labelOf(view: PersonView): string | undefined {
  return PERSON_VIEWS.find((v) => v.view === view)?.label;
}

function rowsIn(view: PersonView): string[] {
  return NOVEMBER.filter((row) => viewIncludes(view, row.responsible)).map((row) => row.description);
}

describe("the three views", () => {
  it('AC-07 offers only the views "Otto", "Luana" and "Casal", in this spelling and order (P2)', () => {
    expect(PERSON_VIEWS.map((v) => v.label)).toEqual(["Otto", "Luana", "Casal"]);
  });

  it("AC-07 each view has the label of the spec", () => {
    expect(labelOf("otto")).toBe("Otto");
    expect(labelOf("luana")).toBe("Luana");
    expect(labelOf("casal")).toBe("Casal");
    expect(PERSON_VIEWS.map((v) => v.view)).toEqual(["otto", "luana", "casal"]);
  });
});

describe("reading the view from the address", () => {
  it('AC-09 without a chosen view the list opens in "Casal"', () => {
    expect(parsePersonView(undefined)).toBe("casal");
    expect(parsePersonView(null)).toBe("casal");
    expect(parsePersonView("")).toBe("casal");
  });

  it('AC-14 opening "/" again, with no view in the address, starts in "Casal"', () => {
    // "/" leads to the current month list without `visao` (decision 0019).
    expect(parsePersonView(undefined)).toBe("casal");
    const label = labelOf(parsePersonView(undefined));
    expect(label).toBe("Casal");
  });

  it("AC-09 the chosen views otto and luana are read from the address", () => {
    expect(parsePersonView("otto")).toBe("otto");
    expect(parsePersonView("luana")).toBe("luana");
  });

  it('R2 an unknown value such as "joao" opens in "Casal", with no error', () => {
    expect(() => parsePersonView("joao")).not.toThrow();
    expect(parsePersonView("joao")).toBe("casal");
  });

  it('R2 a value outside decision 0019 ("Otto", "casal", repeated parameter) opens in "Casal"', () => {
    expect(parsePersonView("Otto")).toBe("casal");
    expect(parsePersonView("casal")).toBe("casal");
    expect(parsePersonView(["otto", "luana"])).toBe("casal");
  });
});

describe("which rows each view shows (RL-08: the responsible)", () => {
  it('AC-01 the view "Otto" shows exactly "Padaria" and "Salário Otto", and no row of Luana', () => {
    expect(rowsIn("otto")).toEqual(["Padaria", "Salário Otto"]);
    expect(viewIncludes("otto", "otto")).toBe(true);
    expect(viewIncludes("otto", "luana")).toBe(false);
  });

  it('AC-02 the view "Luana" shows exactly "Mercado da semana", "Farmácia" and "Salário Luana", and no row of Otto', () => {
    expect(rowsIn("luana")).toEqual(["Mercado da semana", "Farmácia", "Salário Luana"]);
    expect(viewIncludes("luana", "luana")).toBe(true);
    expect(viewIncludes("luana", "otto")).toBe(false);
  });

  it('AC-03 the view "Casal" is the sum of the two: all 5 rows, 2 of Otto + 3 of Luana', () => {
    expect(rowsIn("casal")).toEqual([
      "Mercado da semana",
      "Farmácia",
      "Padaria",
      "Salário Luana",
      "Salário Otto",
    ]);
    expect(rowsIn("casal")).toHaveLength(rowsIn("otto").length + rowsIn("luana").length);
    expect(viewIncludes("casal", "otto")).toBe(true);
    expect(viewIncludes("casal", "luana")).toBe(true);
  });
});

describe("the view after registering", () => {
  it('AC-10 "Cinema" with responsible Luana, saved in the view "Luana": the list comes back in "Luana"', () => {
    expect(viewAfterRegister("luana", "luana")).toBe("luana");
    expect(monthListHref("2026-11", viewAfterRegister("luana", "luana"), 41)).toBe(
      "/lancamentos/2026-11?visao=luana&registrado=41",
    );
  });

  it('AC-11 "Cinema" with responsible Luana, saved in the view "Otto": the list comes back in "Casal"', () => {
    expect(viewAfterRegister("otto", "luana")).toBe("casal");
    expect(monthListHref("2026-11", viewAfterRegister("otto", "luana"), 41)).toBe(
      "/lancamentos/2026-11?registrado=41",
    );
  });

  it('AC-12 "Freela" with responsible Otto, saved in the view "Luana": the list comes back in "Casal"', () => {
    expect(viewAfterRegister("luana", "otto")).toBe("casal");
    expect(monthListHref("2026-11", viewAfterRegister("luana", "otto"), 42)).toBe(
      "/lancamentos/2026-11?registrado=42",
    );
  });

  it('AC-15 "Presente" (15/10/2026, Luana), saved in the view "Otto": the list of October 2026 comes back in "Casal"', () => {
    expect(viewAfterRegister("otto", "luana")).toBe("casal");
    expect(monthListHref({ year: 2026, month: 10 }, viewAfterRegister("otto", "luana"), 43)).toBe(
      "/lancamentos/2026-10?registrado=43",
    );
  });

  it('AC-10 a transaction saved in "Casal" stays in "Casal", whoever is responsible', () => {
    expect(viewAfterRegister("casal", "otto")).toBe("casal");
    expect(viewAfterRegister("casal", "luana")).toBe("casal");
  });
});

describe("the address of a month list in a view (decision 0019)", () => {
  it('AC-09 "Casal" is the address without the parameter', () => {
    expect(monthListHref("2026-11", "casal")).toBe("/lancamentos/2026-11");
    expect(monthListHref({ year: 2026, month: 11 }, "casal")).toBe("/lancamentos/2026-11");
  });

  it('AC-01 "Otto" carries visao=otto', () => {
    expect(monthListHref("2026-11", "otto")).toBe("/lancamentos/2026-11?visao=otto");
  });

  it('AC-02 "Luana" carries visao=luana', () => {
    expect(monthListHref({ year: 2026, month: 11 }, "luana")).toBe("/lancamentos/2026-11?visao=luana");
  });

  it('R1 "Voltar" from a form opened in "Luana" leads to the current month list in "Luana"', () => {
    // Today is 28/11/2026 (spec data); "Voltar" carries no `registrado`.
    expect(monthListHref({ year: 2026, month: 11 }, "luana")).toBe("/lancamentos/2026-11?visao=luana");
  });

  it("R1 the address read back gives the same view", () => {
    for (const { view } of PERSON_VIEWS) {
      const href = monthListHref("2026-11", view);
      const visao = new URL(href, "http://localhost").searchParams.get("visao");
      expect(parsePersonView(visao ?? undefined)).toBe(view);
    }
  });
});

describe("the form addresses carry the view (viewHref, reviewer C-01)", () => {
  it('AC-10 "Nova despesa" opened in the view "Luana" carries visao=luana, so the list can come back in "Luana"', () => {
    expect(viewHref("/lancamentos/nova-despesa", "luana")).toBe("/lancamentos/nova-despesa?visao=luana");
  });

  it('AC-11 "Nova despesa" opened in the view "Otto" carries visao=otto', () => {
    expect(viewHref("/lancamentos/nova-despesa", "otto")).toBe("/lancamentos/nova-despesa?visao=otto");
  });

  it('AC-12 "Nova receita" opened in the view "Luana" carries visao=luana', () => {
    expect(viewHref("/lancamentos/nova-receita", "luana")).toBe("/lancamentos/nova-receita?visao=luana");
  });

  it('AC-09 in "Casal" the form addresses have no parameter', () => {
    expect(viewHref("/lancamentos/nova-despesa", "casal")).toBe("/lancamentos/nova-despesa");
    expect(viewHref("/lancamentos/nova-receita", "casal")).toBe("/lancamentos/nova-receita");
  });

  it("AC-10 with a registered id, visao comes before registrado, as in the month list address", () => {
    expect(viewHref("/lancamentos/2026-11", "luana", 41)).toBe("/lancamentos/2026-11?visao=luana&registrado=41");
    expect(viewHref("/lancamentos/2026-11", "casal", 41)).toBe("/lancamentos/2026-11?registrado=41");
    expect(viewHref("/lancamentos/2026-11", "luana", 41)).toBe(monthListHref("2026-11", "luana", 41));
  });
});
