import Link from "next/link";
import { notFound } from "next/navigation";
import GabimDatabaze from "@/components/GabimDatabaze";
import Vendtakimi from "@/components/Vendtakimi";
import { gjejUdhetimin } from "@/lib/udhetimet";

export const dynamic = "force-dynamic";
export const metadata = { title: "Detajet e udhëtimit" };

export default async function Detajet({ params }: PageProps<"/udhetimi/[id]">) {
  const { id } = await params;
  const rezultati = await gjejUdhetimin(id);

  if (!rezultati.ok) {
    return <GabimDatabaze />;
  }

  const udhetimi = rezultati.teDhenat;
  if (!udhetimi) {
    notFound();
  }

  return (
    <>
      <h1>Detajet e udhëtimit</h1>
      <section className="panel" aria-labelledby="rruga">
        <h2 id="rruga">{udhetimi.nisja} → {udhetimi.destinacioni}</h2>
        <dl className="ride-details">
          <div>
            <dt>Shoferi</dt>
            <dd>{udhetimi.shoferi}</dd>
          </div>
          <div>
            <dt>Ora e nisjes</dt>
            <dd><time dateTime={udhetimi.ora}>{udhetimi.ora}</time></dd>
          </div>
          <div>
            <dt>Vendtakimi</dt>
            <dd>{udhetimi.vendtakimi}</dd>
          </div>
          <div>
            <dt>Vende të lira</dt>
            <dd>{udhetimi.vende}</dd>
          </div>
        </dl>
        <Vendtakimi key={udhetimi.id} />
        {udhetimi.vende > 0 ? (
          <Link className="action action-primary" href={`/udhetimi/${id}/kerkesa`}>
          Kërko vend (simulim)
          </Link>
        ) : (
          <button className="action action-primary" type="button" disabled>
            Nuk ka vende të lira
          </button>
        )}
      </section>
      <Link className="back-link" href="/">Kthehu te lista</Link>
    </>
  );
}
