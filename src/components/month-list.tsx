"use client";

// Month list screen (T-17): prototype blocks 1 and 6.
// List of the month with the person views "Otto", "Luana" and "Casal" (0006,
// TRA-R10): the only filter of the list, and no totals (decision 0013).

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { message } from "@/domain/transactions/messages";
import {
  monthListHref,
  PERSON_VIEWS,
  REGISTERED_PARAM,
  viewHref,
  type PersonView,
} from "@/domain/transactions/person-view";
import type { Responsible, TransactionType } from "@/domain/transactions/validate";
import { formatDateBr, type IsoDate } from "@/lib/dates";
import { formatCents } from "@/lib/money";

export type MonthListRow = {
  id: number;
  date: IsoDate;
  type: TransactionType;
  description: string;
  categoryName: string;
  responsible: Responsible;
  amountCents: number;
};

// Income and expense differ only by the Tipo column (PB-08).
const TYPE_LABELS: Record<TransactionType, string> = { expense: "Despesa", income: "Receita" };
const RESPONSIBLE_LABELS: Record<Responsible, string> = { otto: "Otto", luana: "Luana" };

type Props = {
  /** "Novembro de 2026" (PB-08). */
  title: string;
  /** The month of the list, "AAAA-MM". */
  month: string;
  /** The view shown, already applied to `rows` (decision 0019). */
  view: PersonView;
  /** Already in the order of the month query (decision 0007), only the rows of the view. */
  rows: MonthListRow[];
};

export function MonthList({ title, month, view, rows }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // After saving, the form comes here with the new id (AC-01, AC-03, AC-34).
  // The message and the highlight last while the URL keeps it (PB-05, PB-06):
  // a reload keeps them, leaving the list or starting another action ends them.
  const savedId = Number(searchParams.get(REGISTERED_PARAM) ?? NaN);
  const saved = rows.find((row) => row.id === savedId);
  const highlightId = saved?.id ?? null;
  const success = saved
    ? message(saved.type === "expense" ? "SUCCESS-EXPENSE" : "SUCCESS-INCOME")
    : null;

  // PB-05, PB-06: starting another action ends the message and the highlight.
  // Drop "?registrado" from this history entry, so going back does not bring them back;
  // the view stays in the address (decision 0019).
  function endSuccess() {
    if (success) window.history.replaceState(null, "", monthListHref(month, view));
  }

  // AC-06: another view changes the rows without leaving the list. It replaces the
  // current address, with no new history step (plan answer 3), and without
  // "?registrado", so the message and the highlight end (P5).
  function chooseView(next: PersonView) {
    if (next === view) return;
    router.replace(monthListHref(month, next), { scroll: false });
  }

  return (
    <div>
      {success && (
        <div
          role="status"
          className="mb-[18px] rounded-sm border-l-[3px] border-primary bg-primary/12 px-3.5 py-2.5"
        >
          {success}
        </div>
      )}

      {/* PB-01: actions on top of the list */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild>
            <Link href={viewHref("/lancamentos/nova-despesa", view)} onClick={endSuccess}>
              Nova despesa
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={viewHref("/lancamentos/nova-receita", view)} onClick={endSuccess}>
              Nova receita
            </Link>
          </Button>
        </div>
      </div>

      {/* P1 to P4: segmented control, "Otto", "Luana", "Casal", below the title and the
          actions, above the table, on the left, with no label; the current view in orange */}
      <div className="mb-3.5 flex items-center gap-2.5">
        <div role="group" className="inline-flex overflow-hidden rounded-md border">
          {PERSON_VIEWS.map((option) => {
            const current = option.view === view;
            return (
              <button
                key={option.view}
                type="button"
                aria-pressed={current}
                onClick={() => chooseView(option.view)}
                className={`border-r px-4 py-[7px] text-sm last:border-r-0 ${
                  current
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border bg-card px-2 pt-2">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground">Data</TableHead>
              <TableHead className="text-xs text-muted-foreground">Tipo</TableHead>
              <TableHead className="text-xs text-muted-foreground">Descrição</TableHead>
              <TableHead className="text-xs text-muted-foreground">Categoria</TableHead>
              <TableHead className="text-xs text-muted-foreground">Responsável</TableHead>
              <TableHead className="text-right text-xs text-muted-foreground">Valor</TableHead>
            </TableRow>
          </TableHeader>
          {/* PB-02: an empty month shows only the headers, no text */}
          <TableBody>
            {rows.map((row) => {
              const isNew = row.id === highlightId; // PB-06
              return (
                <TableRow
                  key={row.id}
                  data-new={isNew ? "true" : undefined}
                  className={isNew ? "bg-primary/5 hover:bg-primary/5" : undefined}
                >
                  <TableCell>{formatDateBr(row.date)}</TableCell>
                  <TableCell>{TYPE_LABELS[row.type]}</TableCell>
                  <TableCell className="whitespace-pre-wrap">{row.description}</TableCell>
                  <TableCell>{row.categoryName}</TableCell>
                  <TableCell>{RESPONSIBLE_LABELS[row.responsible]}</TableCell>
                  <TableCell className="text-right">{formatCents(row.amountCents)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
