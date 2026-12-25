import "server-only";
import { getSql } from "./db";

export async function lexoNjoftimet(githubId: string) {
  return getSql()`
    SELECT n.id, n.kerkesa_id, k.statusi, n.lexuar_me IS NOT NULL AS lexuar,
      r.nisja, r.destinacioni
    FROM njoftimet n
    JOIN kerkesat k ON k.id = n.kerkesa_id
    JOIN rides r ON r.id = k.ride_id
    WHERE k.udhetari_id = ${githubId}
    ORDER BY n.id DESC
  `;
}

export async function hapNjoftimin(githubId: string, id: number) {
  const [kerkesa] = await getSql()`
    UPDATE njoftimet n
    SET lexuar_me = COALESCE(n.lexuar_me, now())
    FROM kerkesat k
    WHERE n.id = ${id} AND n.kerkesa_id = k.id AND k.udhetari_id = ${githubId}
    RETURNING k.id AS "kerkesaId", k.ride_id AS "rideId"
  `;
  return kerkesa ?? null;
}
