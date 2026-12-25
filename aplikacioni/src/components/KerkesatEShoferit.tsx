"use client";

import { statusetEKerkeses, type UdhetimiMeKerkesa } from "@/lib/llojet-kerkesat";
import { useKerkesat } from "./useKerkesat";

export default function KerkesatEShoferit() {
  const { gjendja, lidhja, mesazhi, dukeRuajtur, dergo } = useKerkesat<UdhetimiMeKerkesa[]>();
  const bllokuar = dukeRuajtur || Boolean(lidhja);

  return (
    <section className="panel-stack" aria-labelledby="kerkesat-e-mia">
      <h2 id="kerkesat-e-mia">Kërkesat për udhëtimet e mia</h2>
      <div role="status">
        {lidhja && <p>{lidhja}</p>}
        {!gjendja && !lidhja && <p>Po ngarkohen kërkesat…</p>}
        {gjendja?.length === 0 && !lidhja && <p className="panel">Nuk ke kërkesa.</p>}
        {dukeRuajtur && <p>Po ruhet vendimi…</p>}
      </div>
      {mesazhi && <p className="panel" role="alert">{mesazhi}</p>}
      {gjendja?.map((udhetimi) => (
        <article className="panel panel-stack" key={udhetimi.id}>
          <h3>{udhetimi.nisja} → {udhetimi.destinacioni}</h3>
          <p role="status">Vende të lira: {udhetimi.vende}</p>
          {udhetimi.kerkesat.length === 0 && <p>Nuk ke kërkesa.</p>}
          {udhetimi.kerkesat.map((kerkesa) => (
            <div className="panel-stack" key={kerkesa.id}>
              <p>Pasagjeri: {kerkesa.udhetari}</p>
              <p role="status">{statusetEKerkeses[kerkesa.statusi]}</p>
              {kerkesa.statusi === "pending" && (
                <>
                  <button className="action action-primary" type="button" disabled={bllokuar || udhetimi.vende === 0}
                    onClick={() => dergo({ requestId: kerkesa.id, decision: "accept" })}>Prano</button>
                  <button className="action action-outline" type="button" disabled={bllokuar}
                    onClick={() => dergo({ requestId: kerkesa.id, decision: "reject" })}>Refuzo</button>
                </>
              )}
            </div>
          ))}
        </article>
      ))}
    </section>
  );
}
