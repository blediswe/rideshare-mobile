import Link from "next/link";
import type { Udhetimi } from "@/lib/udhetimet";

export default function KartaUdhetimi({ udhetimi }: { udhetimi: Udhetimi }) {
  const { id, nisja, destinacioni, ora, vende } = udhetimi;
  const rruga = `${nisja} → ${destinacioni}`;

  return (
    <article className="panel">
      <h2>{rruga}</h2>
      <div className="ride-summary">
        <time dateTime={ora}>{ora}</time>
        <span className="seat-count">
          {vende === 1 ? "1 vend i lirë" : `${vende} vende të lira`}
        </span>
      </div>
      <Link
        className="action action-outline"
        href={`/udhetimi/${id}`}
        aria-label={`Shiko detajet e udhëtimit ${rruga}`}
      >
        Shiko detajet
      </Link>
    </article>
  );
}
