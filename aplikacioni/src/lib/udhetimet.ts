import { getSql } from "./db";

export type Udhetimi = {
  id: string;
  nisja: string;
  destinacioni: string;
  ora: string;
  vende: number;
  shoferi: string;
  vendtakimi: string;
};

type Rezultati<T> = { ok: true; teDhenat: T } | { ok: false };

async function lexo<T>(pyetja: (sql: ReturnType<typeof getSql>) => Promise<T>): Promise<Rezultati<T>> {
  try {
    return { ok: true, teDhenat: await pyetja(getSql()) };
  } catch {
    return { ok: false };
  }
}

export function lexoUdhetimet() {
  return lexo(async (sql) => {
    const rreshtat = await sql`
      SELECT id, nisja, destinacioni, ora, vende, shoferi, vendtakimi
      FROM rides
      ORDER BY id
    `;

    return rreshtat as Udhetimi[];
  });
}

export function gjejUdhetimin(id: string) {
  return lexo<Udhetimi | null>(async (sql) => {
    const [udhetimi] = (await sql`
      SELECT id, nisja, destinacioni, ora, vende, shoferi, vendtakimi
      FROM rides
      WHERE id = ${id}
    `) as Udhetimi[];

    return udhetimi ?? null;
  });
}
