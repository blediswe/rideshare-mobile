import Link from "next/link";
import { notFound } from "next/navigation";
import GabimDatabaze from "@/components/GabimDatabaze";
import KerkesaEPasagjerit from "@/components/KerkesaEPasagjerit";
import { idNgaSesioni } from "@/lib/auth";
import { lexoProfilin } from "@/lib/lejet";
import { gjejUdhetimin } from "@/lib/udhetimet";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kërkesa për udhëtim" };

export default async function Kerkesa({ params }: PageProps<"/udhetimi/[id]/kerkesa">) {
  const { id } = await params;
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
  try {
    profili = githubId ? await lexoProfilin(githubId) : null;
  } catch {
    return <GabimDatabaze />;
  }

  return (
    <>
      <h1>Kërkesa</h1>
      <section className="panel panel-stack" aria-labelledby="rruga-e-kerkeses">
        <h2 id="rruga-e-kerkeses">{udhetimi.nisja} → {udhetimi.destinacioni}</h2>
        {!githubId && <Link className="action action-primary" href="/panel">Hyr për të kërkuar vend</Link>}
        {githubId && profili?.roli !== "udhetar" && <p>Kërkesat për vend dërgohen nga pasagjerët.</p>}
        {profili?.roli === "udhetar" && <KerkesaEPasagjerit key={id} rideId={id} />}
      </section>
      <Link className="back-link" href={`/udhetimi/${id}`}>Kthehu te detajet</Link>
    </>
  );
}
