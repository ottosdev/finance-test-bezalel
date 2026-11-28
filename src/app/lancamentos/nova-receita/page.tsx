import { connection } from "next/server";
import { TransactionForm } from "@/components/transaction-form";
import { parsePersonView, VIEW_PARAM } from "@/domain/transactions/person-view";
import { monthKey, monthOf, todayInBrasilia } from "@/lib/dates";
import { listActiveCategoriesByType } from "@/server/categories/list-active-by-type";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// New income form (AC-03, AC-07): only the 4 income categories (RL-07), no payment method (RL-04).
// The view chosen on the list comes in "?visao" and goes back to the list (decision 0019).
export default async function NewIncomePage({ searchParams }: Props) {
  await connection();
  const view = parsePersonView((await searchParams)[VIEW_PARAM]); // none or unknown: "Casal"
  const categories = await listActiveCategoriesByType("income");
  // "Voltar" goes to the current month in Brasília time, as "/" does (decision 0004).
  const currentMonth = monthKey(monthOf(todayInBrasilia(new Date())));
  return (
    <TransactionForm type="income" categories={categories} view={view} currentMonth={currentMonth} />
  );
}
