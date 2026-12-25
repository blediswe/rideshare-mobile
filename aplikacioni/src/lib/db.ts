import "server-only";
import { neon } from "@neondatabase/serverless";

export function getSql() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (!databaseUrl) {
    throw new Error("Databaza nuk është konfiguruar.");
  }

  return neon(databaseUrl, {
    fetchOptions: { signal: AbortSignal.timeout(10_000) },
  });
}
