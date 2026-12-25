import "server-only";
import { getSql } from "./db";
import type { Udhetimi } from "./udhetimet";

type Profili = {
  emri: string;
  roli: "udhetar" | "shofer";
};

type UdhetimiIPronarit = Pick<Udhetimi, "id" | "nisja" | "destinacioni" | "ora">;

export async function lexoProfilin(githubId: string): Promise<Profili | null> {
  const sql = getSql();
  const [profili] = (await sql`
    SELECT emri, roli FROM profilet WHERE github_id = ${githubId}
  `) as Profili[];

  return profili ?? null;
}

export async function lexoUdhetimetEPronarit(githubId: string) {
  const sql = getSql();
  const udhetimet = await sql`
    SELECT r.id, r.nisja, r.destinacioni, r.ora
    FROM rides r
    JOIN profilet p ON p.github_id = r.shofer_id
    WHERE p.github_id = ${githubId} AND p.roli = 'shofer'
    ORDER BY r.id
  `;

  return udhetimet as UdhetimiIPronarit[];
}

export async function ndryshoOrenEPronarit(githubId: string, id: string, ora: string) {
  const sql = getSql();
  const rows = await sql`
    UPDATE rides AS r
    SET ora = ${ora}
    WHERE r.id = ${id} AND r.shofer_id = ${githubId}
      AND EXISTS (
        SELECT 1 FROM profilet p
        WHERE p.github_id = r.shofer_id AND p.roli = 'shofer'
        FOR SHARE
      )
    RETURNING r.id
  `;

  return rows.length === 1;
}
