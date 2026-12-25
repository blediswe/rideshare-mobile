import "server-only";
import { getSql } from "./db";

export type GjendjaEPreferimeve = { ruajtur: boolean; gjithsej: number };

function pyetGjendjen(sql: ReturnType<typeof getSql>, githubId: string, rideId: string) {
  return sql`
    SELECT COALESCE(BOOL_OR(ride_id = ${rideId}), FALSE) AS ruajtur,
           COUNT(*)::INTEGER AS gjithsej
    FROM preferimet
    WHERE github_id = ${githubId}
  `;
}

export async function lexoPreferimet(githubId: string, rideId: string): Promise<GjendjaEPreferimeve> {
  const [gjendja] = await pyetGjendjen(getSql(), githubId, rideId);
  return gjendja as GjendjaEPreferimeve;
}

export async function shtoPreferimin(githubId: string, rideId: string): Promise<GjendjaEPreferimeve> {
  const sql = getSql();
  const [, [gjendja]] = await sql.transaction([
    sql`
      INSERT INTO preferimet (github_id, ride_id) VALUES (${githubId}, ${rideId})
      ON CONFLICT (github_id, ride_id) DO NOTHING
    `,
    pyetGjendjen(sql, githubId, rideId),
  ]);

  return gjendja as GjendjaEPreferimeve;
}
