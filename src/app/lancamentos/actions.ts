"use server";

// Server Action of the transaction forms (decision 0018): it only forwards to
// the register function, with the server clock as the current instant.

import {
  registerTransaction,
  type RegisterRequest,
  type RegisterResult,
} from "@/server/transactions/register";

export async function registerTransactionAction(
  request: RegisterRequest,
): Promise<RegisterResult> {
  return registerTransaction(request, new Date()); // decision 0016: server clock
}
