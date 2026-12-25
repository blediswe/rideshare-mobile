import Link from "next/link";
import { notFound } from "next/navigation";
import GabimDatabaze from "@/components/GabimDatabaze";
import Preferimi from "@/components/Preferimi";
import Vendtakimi from "@/components/Vendtakimi";
import { idNgaSesioni } from "@/lib/auth";
import { lexoPreferimet } from "@/lib/preferimet";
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

  const githubId = await idNgaSesioni().catch(() => null);
  const preferimet = githubId ? await lexoPreferimet(githubId, udhetimi.id).catch(() => null) : null;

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
        {preferimet && <Preferimi key={`preferimi:${udhetimi.id}`} rideId={udhetimi.id} fillestare={preferimet} />}
        {!githubId && <Link className="action action-outline favorite-control" href="/panel">Hyr për të ruajtur udhëtimin</Link>}
        {githubId && !preferimet && (
          <div className="favorite-control panel-stack">
            <p role="status">Të preferuarat nuk u ngarkuan.</p>
            <form method="get">
              <button className="action action-outline" type="submit">Provo përsëri</button>
            </form>
          </div>
        )}
        <Vendtakimi key={`vendtakimi:${udhetimi.id}`} />
        {udhetimi.vende > 0 || githubId ? (
          <Link className="action action-primary" href={`/udhetimi/${id}/kerkesa`}>
            {udhetimi.vende > 0 ? "Kërko vend" : "Shiko kërkesën"}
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
