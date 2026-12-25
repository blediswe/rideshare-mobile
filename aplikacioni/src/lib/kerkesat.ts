import "server-only";
import { getSql } from "./db";
import type { GjendjaEKerkeses, UdhetimiMeKerkesa, VeprimiIKerkeses } from "./llojet-kerkesat";

export async function lexoKerkesen(udhetimi: string, udhetari: string) {
  const [gjendja] = await getSql()`
    SELECT r.vende, r.ora, k.statusi, k.id
    FROM rides r
    JOIN profilet p ON p.github_id = ${udhetari}
    LEFT JOIN kerkesat k ON k.ride_id = r.id AND k.udhetari_id = p.github_id
    WHERE r.id = ${udhetimi} AND (p.roli = 'udhetar' OR k.id IS NOT NULL)
  ` as GjendjaEKerkeses[];
  return gjendja ?? null;
}

export async function lexoKerkesatEShoferit(shoferi: string) {
  return await getSql()`
    SELECT r.id, r.nisja, r.destinacioni, r.vende,
      COALESCE(json_agg(json_build_object('id', k.id, 'statusi', k.statusi, 'udhetari', p.emri)
        ORDER BY k.id DESC) FILTER (WHERE k.id IS NOT NULL), '[]'::json) AS kerkesat
    FROM rides r
    JOIN profilet s ON s.github_id = r.shofer_id AND s.roli = 'shofer'
    LEFT JOIN kerkesat k ON k.ride_id = r.id
    LEFT JOIN profilet p ON p.github_id = k.udhetari_id
    WHERE r.shofer_id = ${shoferi}
    GROUP BY r.id
    ORDER BY r.id
  ` as UdhetimiMeKerkesa[];
}

export async function shkruajKerkesen(githubId: string, veprimi: VeprimiIKerkeses) {
  const sql = getSql();
  const [rreshti] = "rideId" in veprimi
    ? await sql`SELECT public.dergo_kerkesen(${veprimi.rideId}, ${githubId}) AS rezultati`
    : await sql`SELECT public.vendos_per_kerkesen(${veprimi.requestId}, ${githubId}, ${veprimi.decision === "accept"}) AS rezultati`;
  return rreshti.rezultati;
}
