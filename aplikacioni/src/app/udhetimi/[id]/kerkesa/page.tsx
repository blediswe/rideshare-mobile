import Link from "next/link";
import { notFound } from "next/navigation";
import GabimDatabaze from "@/components/GabimDatabaze";
import KerkesaEPasagjerit from "@/components/KerkesaEPasagjerit";
import { eshteIdNumerike } from "@/lib/api-private";
import { idNgaSesioni } from "@/lib/auth";
import { lexoKerkesen } from "@/lib/kerkesat";
import { lexoProfilin } from "@/lib/lejet";
import { gjejUdhetimin } from "@/lib/udhetimet";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kërkesa për udhëtim" };

export default async function Kerkesa({ params, searchParams }: PageProps<"/udhetimi/[id]/kerkesa">) {
  const { id } = await params;
  const { kerkesa } = await searchParams;
  const rezultati = await gjejUdhetimin(id);

  if (!rezultati.ok) {
    return <GabimDatabaze />;
  }

  const udhetimi = rezultati.teDhenat;
  if (!udhetimi) {
    notFound();
  }
  const githubId = await idNgaSesioni();
  let profili;
  let kerkesaEGjetur = false;
  let idEKerkeses: number | undefined;
  if (kerkesa !== undefined) {
    const numer = typeof kerkesa === "string" && /^[1-9]\d*$/.test(kerkesa) ? Number(kerkesa) : null;
    if (!githubId || !eshteIdNumerike(numer)) notFound();
    idEKerkeses = numer;
  }
  try {
    profili = githubId ? await lexoProfilin(githubId) : null;
    if (githubId && idEKerkeses !== undefined) {
      const gjendja = await lexoKerkesen(id, githubId);
      kerkesaEGjetur = gjendja?.id === idEKerkeses;
    }
  } catch {
    return <GabimDatabaze />;
  }
  if (idEKerkeses !== undefined && !kerkesaEGjetur) notFound();
  const shfaqKerkesen = profili?.roli === "udhetar" || kerkesaEGjetur;

  return (
    <>
      <h1>{idEKerkeses ? `Kërkesa K-${idEKerkeses}` : "Kërkesa"}</h1>
      <section className="panel panel-stack" aria-labelledby="rruga-e-kerkeses">
        <h2 id="rruga-e-kerkeses">{udhetimi.nisja} → {udhetimi.destinacioni}</h2>
        {!githubId && <Link className="action action-primary" href="/panel">Hyr për të kërkuar vend</Link>}
        {githubId && !shfaqKerkesen && <p>Kërkesat për vend dërgohen nga pasagjerët.</p>}
        {shfaqKerkesen && <KerkesaEPasagjerit key={id} rideId={id} />}
      </section>
      <Link className="back-link" href={`/udhetimi/${id}`}>Kthehu te detajet</Link>
    </>
  );
}
