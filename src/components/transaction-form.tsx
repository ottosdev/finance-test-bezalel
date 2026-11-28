"use client";

// New expense / new income form (T-18): prototype blocks 2 to 5.
// The browser runs the shared validation before sending (section 6.3, decision 0018);
// the server validates again and its errors are shown the same way.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, useTransition, type ReactNode } from "react";
import { registerTransactionAction } from "@/app/lancamentos/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  PAYMENT_METHODS,
  RESPONSIBLES,
  validateTransaction,
  type FieldErrors,
  type PaymentMethod,
  type Responsible,
  type TransactionField,
  type TransactionInput,
  type TransactionType,
} from "@/domain/transactions/validate";
import {
  monthListHref,
  viewAfterRegister,
  type PersonView,
} from "@/domain/transactions/person-view";
import { formatDateBr, todayInBrasilia } from "@/lib/dates";
import { isMoneyInputChar } from "@/lib/money";
import type { CategoryOption } from "@/server/categories/list-active-by-type";

const TITLES: Record<TransactionType, string> = { expense: "Nova despesa", income: "Nova receita" };
// AC-05: exactly Otto and Luana.
const RESPONSIBLE_LABELS: Record<Responsible, string> = { otto: "Otto", luana: "Luana" };
// AC-06: exactly Dinheiro, Débito and Pix; no credit card in this demand.
const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cash: "Dinheiro",
  debit: "Débito",
  pix: "Pix",
};

type Props = {
  type: TransactionType;
  /** Active categories of this type, in the order of table 3.2 (AC-07, RL-07). */
  categories: CategoryOption[];
  /** The view chosen on the list (decision 0019); "Casal" when none. */
  view: PersonView;
  /** The current month, "AAAA-MM", target of "Voltar". */
  currentMonth: string;
};

export function TransactionForm({ type, categories, view, currentMonth }: Props) {
  const router = useRouter();
  const id = useId();
  const [pending, startTransition] = useTransition();

  const [amount, setAmount] = useState("");
  // AC-04, AC-30: today in Brasília time from the browser clock, set once the
  // form runs in the browser (the server clock must not decide it).
  const [date, setDate] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [categoryCode, setCategoryCode] = useState("");
  const [responsible, setResponsible] = useState(""); // AC-05: opens empty
  const [paymentMethod, setPaymentMethod] = useState("");
  const [note, setNote] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [duplicate, setDuplicate] = useState<string | null>(null);

  useEffect(() => {
    setDate((current) => current ?? formatDateBr(todayInBrasilia(new Date()))); // AC-04, RL-03
  }, []);

  /** Any change goes back to the plain form: the duplicate question was about the old data. */
  function edit(set: (value: string) => void) {
    return (value: string) => {
      set(value);
      setDuplicate(null);
    };
  }

  function currentInput(): TransactionInput {
    return {
      type,
      amount,
      date: date ?? "",
      description,
      categoryCode,
      responsible,
      paymentMethod: type === "expense" ? paymentMethod : undefined, // RL-04
      note,
    };
  }

  function send(confirmDuplicate: boolean) {
    const input = currentInput();
    // Section 6.3: every error at once, in the browser, before sending.
    const check = validateTransaction(input, todayInBrasilia(new Date()));
    if (!check.ok) {
      setErrors(check.errors);
      setDuplicate(null);
      return;
    }
    setErrors({});
    startTransition(async () => {
      const result = await registerTransactionAction({ ...input, confirmDuplicate });
      if (result.status === "invalid") {
        setErrors(result.errors); // the server validates again (section 6.3, rule 3)
        setDuplicate(null);
      } else if (result.status === "duplicate") {
        setDuplicate(result.message); // RL-12: nothing saved yet
      } else {
        // AC-01, AC-03, AC-34: the list of the month of the saved date, with the message,
        // in the same view, or in "Casal" if the responsible is not in it (AC-10 to AC-12, AC-15).
        const back = viewAfterRegister(view, result.transaction.responsible);
        router.push(monthListHref(result.month, back, result.transaction.id));
      }
    });
  }

  const fieldId = (field: TransactionField) => `${id}-${field}`;
  const errorOf = (field: TransactionField) => errors[field]?.message;

  return (
    <div className="rounded-lg border bg-card p-6">
      <h1 className="mb-5 text-xl font-semibold">{TITLES[type]}</h1>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!pending && !duplicate) send(false);
        }}
      >
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <Field id={fieldId("amount")} label="Valor" error={errorOf("amount")}>
            {/* PB-04: "R$" is only a label, outside the field */}
            <div className="flex items-stretch">
              <span
                aria-hidden="true"
                className={`flex items-center rounded-l-md border border-r-0 bg-field px-2.5 text-muted-foreground ${
                  errorOf("amount") ? "border-destructive" : "border-input"
                }`}
              >
                R$
              </span>
              <Input
                id={fieldId("amount")}
                inputMode="decimal"
                autoComplete="off"
                className="rounded-l-none"
                value={amount}
                aria-invalid={errorOf("amount") ? true : undefined}
                aria-describedby={errorOf("amount") ? `${fieldId("amount")}-error` : undefined}
                onChange={(event) => {
                  const typed = event.target.value;
                  const inputType = (event.nativeEvent as InputEvent).inputType ?? "";
                  // PL-01: other characters do not enter while typing; pasted or
                  // dropped text is kept as it is and the validation shows VL-01.
                  const kept = inputType.startsWith("insertFrom")
                    ? typed
                    : [...typed].filter(isMoneyInputChar).join("");
                  edit(setAmount)(kept);
                }}
              />
            </div>
          </Field>

          <Field id={fieldId("date")} label="Data" error={errorOf("date")}>
            {/* PB-07: typed as dd/mm/aaaa */}
            <Input
              id={fieldId("date")}
              inputMode="numeric"
              autoComplete="off"
              value={date ?? ""}
              aria-invalid={errorOf("date") ? true : undefined}
              aria-describedby={errorOf("date") ? `${fieldId("date")}-error` : undefined}
              onChange={(event) => edit(setDate)(event.target.value)}
            />
          </Field>

          <Field
            id={fieldId("description")}
            label="Descrição"
            error={errorOf("description")}
            full
          >
            <Input
              id={fieldId("description")}
              autoComplete="off"
              value={description}
              aria-invalid={errorOf("description") ? true : undefined}
              aria-describedby={
                errorOf("description") ? `${fieldId("description")}-error` : undefined
              }
              onChange={(event) => edit(setDescription)(event.target.value)}
            />
          </Field>

          <Field id={fieldId("categoryCode")} label="Categoria" error={errorOf("categoryCode")}>
            <NativeSelect
              id={fieldId("categoryCode")}
              value={categoryCode}
              aria-invalid={errorOf("categoryCode") ? true : undefined}
              aria-describedby={
                errorOf("categoryCode") ? `${fieldId("categoryCode")}-error` : undefined
              }
              onChange={(event) => edit(setCategoryCode)(event.target.value)}
            >
              <NativeSelectOption value="">Selecione</NativeSelectOption>
              {categories.map((category) => (
                <NativeSelectOption key={category.code} value={category.code}>
                  {category.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>

          <Field id={fieldId("responsible")} label="Responsável" error={errorOf("responsible")}>
            <NativeSelect
              id={fieldId("responsible")}
              value={responsible}
              aria-invalid={errorOf("responsible") ? true : undefined}
              aria-describedby={
                errorOf("responsible") ? `${fieldId("responsible")}-error` : undefined
              }
              onChange={(event) => edit(setResponsible)(event.target.value)}
            >
              <NativeSelectOption value="">Selecione</NativeSelectOption>
              {RESPONSIBLES.map((option) => (
                <NativeSelectOption key={option} value={option}>
                  {RESPONSIBLE_LABELS[option]}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>

          {type === "expense" && (
            <Field
              id={fieldId("paymentMethod")}
              label="Forma de pagamento"
              error={errorOf("paymentMethod")}
            >
              <NativeSelect
                id={fieldId("paymentMethod")}
                value={paymentMethod}
                aria-invalid={errorOf("paymentMethod") ? true : undefined}
                aria-describedby={
                  errorOf("paymentMethod") ? `${fieldId("paymentMethod")}-error` : undefined
                }
                onChange={(event) => edit(setPaymentMethod)(event.target.value)}
              >
                <NativeSelectOption value="">Selecione</NativeSelectOption>
                {PAYMENT_METHODS.map((option) => (
                  <NativeSelectOption key={option} value={option}>
                    {PAYMENT_LABELS[option]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>
          )}

          <Field id={fieldId("note")} label="Observação (opcional)" error={errorOf("note")} full>
            <Textarea
              id={fieldId("note")}
              className="min-h-20 resize-y"
              value={note}
              aria-invalid={errorOf("note") ? true : undefined}
              aria-describedby={errorOf("note") ? `${fieldId("note")}-error` : undefined}
              onChange={(event) => edit(setNote)(event.target.value)}
            />
          </Field>
        </div>

        {duplicate ? (
          // PB-08: the duplicate question is a box inside the form (RL-12, AC-27, AC-28).
          <div role="alert" className="mt-5 rounded-lg border border-primary bg-primary/12 px-4 py-3.5">
            <p className="mb-3">{duplicate}</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button type="button" disabled={pending} onClick={() => send(true)}>
                Registrar mesmo assim
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={() => setDuplicate(null)} // AC-28: nothing saved, data kept
              >
                Voltar ao formulário
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={pending}>
              Registrar
            </Button>
            {/* PB-03: discards what was typed, without asking, back to the current month,
                in the chosen view (decision 0019) */}
            <Button asChild variant="link" className="px-1">
              <Link href={monthListHref(currentMonth, view)}>Voltar</Link>
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  full,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label htmlFor={id} className="mb-1.5 text-[13px] font-normal text-muted-foreground">
        {label}
      </Label>
      {children}
      {/* Section 6.3: the message next to its field, no separate window */}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
