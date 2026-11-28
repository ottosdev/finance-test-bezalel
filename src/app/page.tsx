import { redirect } from "next/navigation";
import { connection } from "next/server";
import { monthKey, monthOf, todayInBrasilia } from "@/lib/dates";

// PB-01: the app opens on the list of the current month, in Brasília time (decision 0004).
export default async function Home() {
  await connection(); // "today" is read at each request, never at build time
  redirect(`/lancamentos/${monthKey(monthOf(todayInBrasilia(new Date())))}`);
}
