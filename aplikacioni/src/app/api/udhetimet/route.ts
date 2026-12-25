import { lexoUdhetimet } from "@/lib/udhetimet";

export const dynamic = "force-dynamic";

export async function GET() {
  const rezultati = await lexoUdhetimet();
  const headers = new Headers({ "Cache-Control": "no-store" });

  if (!rezultati.ok) {
    return Response.json({ error: "Lista nuk mund të lexohet tani." }, { status: 503, headers });
  }

  const trips = rezultati.teDhenat.map(({ id, nisja, destinacioni, ora, vende, vendtakimi }) => ({
    id, nisja, destinacioni, ora, vende, vendtakimi,
  }));
  headers.set("X-RideShare-Source", "server");
  headers.set("X-RideShare-Saved-At", new Date().toISOString());
  return Response.json({ trips }, { headers });
}
