import KartaUdhetimi from "@/components/KartaUdhetimi";
import { udhetimet } from "@/lib/udhetimet";

export default function FaqjaKryesore() {
  return (
    <>
      <h1>Lista e udhëtimeve</h1>
      <ul className="ride-list" role="list">
        {udhetimet.map((udhetimi) => (
          <li key={udhetimi.id}>
            <KartaUdhetimi udhetimi={udhetimi} />
          </li>
        ))}
      </ul>
    </>
  );
}
