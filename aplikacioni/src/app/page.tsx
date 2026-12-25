import GabimDatabaze from "@/components/GabimDatabaze";
import KartaUdhetimi from "@/components/KartaUdhetimi";
import { lexoUdhetimet } from "@/lib/udhetimet";

export const dynamic = "force-dynamic";

export default async function FaqjaKryesore() {
  const rezultati = await lexoUdhetimet();

  if (!rezultati.ok) {
    return <GabimDatabaze />;
  }

  const udhetimet = rezultati.teDhenat;

  return (
    <>
      <h1>Lista e udhëtimeve</h1>
      {udhetimet.length === 0 ? (
        <p className="panel">Nuk ka udhëtime për momentin.</p>
      ) : (
        <ul className="ride-list" role="list">
          {udhetimet.map((udhetimi) => (
            <li key={udhetimi.id}>
              <KartaUdhetimi udhetimi={udhetimi} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
