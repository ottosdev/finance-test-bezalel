import { connection } from "next/server";
import { TransactionForm } from "@/components/transaction-form";
import { parsePersonView, VIEW_PARAM } from "@/domain/transactions/person-view";
import { monthKey, monthOf, todayInBrasilia } from "@/lib/dates";
import { listActiveCategoriesByType } from "@/server/categories/list-active-by-type";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// New expense form (AC-01, AC-02, AC-06, AC-07): only the 12 expense categories (RL-07).
// The view chosen on the list comes in "?visao" and goes back to the list (decision 0019).
export default async function NewExpensePage({ searchParams }: Props) {
  await connection();
  const view = parsePersonView((await searchParams)[VIEW_PARAM]); // none or unknown: "Casal"
  const categories = await listActiveCategoriesByType("expense");
  // "Voltar" goes to the current month in Brasília time, as "/" does (decision 0004).
  const currentMonth = monthKey(monthOf(todayInBrasilia(new Date())));
  return (
    <TransactionForm type="expense" categories={categories} view={view} currentMonth={currentMonth} />
  );
}
