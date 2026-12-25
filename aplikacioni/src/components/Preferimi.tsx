"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ruajPreferimin } from "@/app/udhetimi/[id]/actions";
import type { GjendjaEPreferimeve } from "@/lib/preferimet";

type Statusi = "gati" | "pritje" | "sukses" | "gabim" | "hyr";

const etiketat: Record<Statusi, string> = {
  gati: "Ruaj udhëtimin",
  pritje: "Po ruhet…",
  sukses: "I ruajtur",
  gabim: "Provo përsëri",
  hyr: "Hyr përsëri",
};

const mesazhet: Record<Statusi, string> = {
  gati: "",
  pritje: "Po presim konfirmimin e serverit.",
  sukses: "Udhëtimi është te të preferuarat.",
  gabim: "Ruajtja dështoi. Mund të provosh përsëri.",
  hyr: "Hyr në llogari për të ruajtur udhëtimin.",
};

export default function Preferimi({ rideId, fillestare }: { rideId: string; fillestare: GjendjaEPreferimeve }) {
  const [konfirmuar, vendosKonfirmimin] = useState(fillestare);
  const [statusi, vendosStatusin] = useState<Statusi>(fillestare.ruajtur ? "sukses" : "gati");
  const neRuajtje = useRef(false);
  const nePritje = statusi === "pritje";
  const ylliMbushur = nePritje || konfirmuar.ruajtur;
  const gjithsej = konfirmuar.gjithsej + (nePritje ? 1 : 0);

  async function ruaj() {
    if (neRuajtje.current || konfirmuar.ruajtur) return;

    neRuajtje.current = true;
    vendosStatusin("pritje");
    try {
      const rezultati = await ruajPreferimin(rideId);
      if (rezultati.statusi === "sukses") {
        vendosKonfirmimin(rezultati.gjendja);
      }
      vendosStatusin(rezultati.statusi);
    } catch {
      vendosStatusin("gabim");
    } finally {
      neRuajtje.current = false;
    }
  }

  return (
    <section className="favorite-control panel-stack" aria-label="Preferimet personale">
      {statusi === "hyr" ? (
        <Link className="action action-outline" href="/panel">{etiketat.hyr}</Link>
      ) : (
        <button className="action action-outline favorite-button" type="button" onClick={ruaj}
          disabled={ylliMbushur} aria-busy={nePritje}>
          <span aria-hidden="true">{ylliMbushur ? "★" : "☆"}</span>
          {etiketat[statusi]}
        </button>
      )}
      <div role="status" className="favorite-status">
        {mesazhet[statusi] && <p>{mesazhet[statusi]}</p>}
        <p>Të preferuarat <strong>{gjithsej}</strong></p>
      </div>
    </section>
  );
}
