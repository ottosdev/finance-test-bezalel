import { notFound } from "next/navigation";
import { connection } from "next/server";
import { MonthList } from "@/components/month-list";
import { parsePersonView, VIEW_PARAM } from "@/domain/transactions/person-view";
import { monthKey, monthTitlePt, parseMonthKey } from "@/lib/dates";
import { listMonthTransactions } from "@/server/transactions/list-month";

type Props = {
  params: Promise<{ mes: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Month list (AC-33, AC-34, AC-35; PB-01, PB-02, PB-05, PB-06, PB-08),
// filtered by the person view in "?visao" (TRA-R10, decision 0019).
export default async function MonthPage({ params, searchParams }: Props) {
  await connection();
  const { mes } = await params;
  const month = parseMonthKey(mes);
  if (!month) notFound();

  // No view, or a value that does not exist: "Casal", with no message (AC-09).
  const view = parsePersonView((await searchParams)[VIEW_PARAM]);
  const rows = await listMonthTransactions(month, view); // decision 0007: same order in every view

  return (
    <MonthList
      title={monthTitlePt(month)}
      month={monthKey(month)}
      view={view}
      rows={rows.map((row) => ({
        id: row.id,
        date: row.date,
        type: row.type,
        description: row.description,
        categoryName: row.categoryName,
        responsible: row.responsible,
        amountCents: row.amountCents,
      }))}
    />
  );
}
