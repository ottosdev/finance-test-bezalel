import { resetTestDb } from "./reset-test-db";

export default async function setup(): Promise<void> {
  await resetTestDb();
}
