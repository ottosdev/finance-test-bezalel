// Person views of the month list: "Otto", "Luana" and "Casal" (TRA-R10,
// transactions-001 section 1.3). Pure: no screen, no database (decision 0018).
// The chosen view lives in the address, in the `visao` parameter; "Casal" is
// the address without it (decision 0019).

import { monthKey, type YearMonth } from "@/lib/dates";
import type { Responsible } from "./validate";

export type PersonView = "otto" | "luana" | "casal";

/** Name of the address parameter that carries the view (decision 0019). */
export const VIEW_PARAM = "visao";

/** Name of the address parameter that carries the transaction just registered (TRA-R06). */
export const REGISTERED_PARAM = "registrado";

/** The view used when none is chosen or the value does not exist (AC-09, AC-14). */
export const DEFAULT_VIEW: PersonView = "casal";

/** The three views, in the order of the screen (P2), labels copied from spec.md, "Mensagens e textos". */
export const PERSON_VIEWS: readonly { view: PersonView; label: string }[] = [
  { view: "otto", label: "Otto" },
  { view: "luana", label: "Luana" },
  { view: "casal", label: "Casal" },
];

/**
 * Reads the `visao` parameter. Without it, or with a value that does not exist
 * (e.g. "joao", or the parameter repeated), the view is "Casal", with no error
 * (decision 0019).
 */
export function parsePersonView(value: unknown): PersonView {
  if (value === "otto" || value === "luana") return value;
  return DEFAULT_VIEW;
}

/** The responsible a view filters by, or null when it shows everyone ("Casal" is the sum, section 1.3). */
export function viewResponsible(view: PersonView): Responsible | null {
  return view === "casal" ? null : view; // RL-08
}

/** True when a transaction of this responsible appears in the view (RL-08). */
export function viewIncludes(view: PersonView, responsible: Responsible): boolean {
  const only = viewResponsible(view);
  return only === null || only === responsible;
}

/**
 * The view the list comes back in after saving: the same view when the
 * responsible is in it, otherwise "Casal" (spec answers 2 and 3; AC-10, AC-11,
 * AC-12, AC-15).
 */
export function viewAfterRegister(view: PersonView, responsible: Responsible): PersonView {
  return viewIncludes(view, responsible) ? view : DEFAULT_VIEW;
}

/**
 * An address that carries the view: "/lancamentos/nova-despesa?visao=otto";
 * "Casal" has no parameter (decision 0019). With `registeredId`, adds
 * `registrado` (TRA-R06). The one place of the `visao` address rule.
 */
export function viewHref(path: string, view: PersonView, registeredId?: string | number): string {
  const params = new URLSearchParams();
  const only = viewResponsible(view);
  if (only !== null) params.set(VIEW_PARAM, only);
  if (registeredId !== undefined) params.set(REGISTERED_PARAM, String(registeredId));
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

/**
 * Address of the list of a month in a view: "/lancamentos/2026-11?visao=otto";
 * "Casal" has no parameter. With `registeredId`, adds `registrado` (TRA-R06).
 * Also the target of the form's "Voltar" (decision 0019).
 */
export function monthListHref(
  month: YearMonth | string,
  view: PersonView,
  registeredId?: string | number,
): string {
  const key = typeof month === "string" ? month : monthKey(month);
  return viewHref(`/lancamentos/${key}`, view, registeredId);
}
