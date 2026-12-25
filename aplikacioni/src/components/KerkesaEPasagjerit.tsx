"use client";

import { statusetEKerkeses, type GjendjaEKerkeses } from "@/lib/llojet-kerkesat";
import { useKerkesat } from "./useKerkesat";

export default function KerkesaEPasagjerit({ rideId }: { rideId: string }) {
  const { gjendja, lidhja, mesazhi, dukeRuajtur, dergo } = useKerkesat<GjendjaEKerkeses>(rideId);

  return (
    <div className="panel-stack">
      <div className="panel-stack" role="status">
        {lidhja && <p>{lidhja}</p>}
        {!gjendja && !lidhja && <p>Po ngarkohet kërkesa…</p>}
        {gjendja && (
          <>
            {gjendja.statusi && <h3>{statusetEKerkeses[gjendja.statusi]}</h3>}
            <p>Ora e nisjes: <time dateTime={gjendja.ora}>{gjendja.ora}</time></p>
            <p>Vende të lira: {gjendja.vende}</p>
            {gjendja.statusi === "pending" && <p>Kërkesa pret vendimin e shoferit.</p>}
          </>
        )}
      </div>
      {gjendja && !gjendja.statusi && (
        <button className="action action-primary" type="button" onClick={() => dergo({ rideId })}
          disabled={gjendja.vende === 0 || dukeRuajtur || Boolean(lidhja)}>
          {dukeRuajtur ? "Po dërgohet…" : gjendja.vende === 0 ? "Nuk ka vende të lira" : "Dërgo kërkesën"}
        </button>
      )}
      {mesazhi && <p role="alert">{mesazhi}</p>}
    </div>
  );
}
