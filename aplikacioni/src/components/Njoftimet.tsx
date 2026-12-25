"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLeximiPeriodik } from "./useLeximiPeriodik";

type Njoftimi = {
  id: number;
  kerkesa_id: number;
  statusi: "accepted" | "rejected";
  lexuar: boolean;
  nisja: string;
  destinacioni: string;
};

const api = "/api/njoftimet";
const mesazhiHapjes = "Njoftimi nuk u hap. Provo përsëri.";

function pergjigjja(njoftimi: Njoftimi) {
  return `Kërkesa K-${njoftimi.kerkesa_id} u ${njoftimi.statusi === "accepted" ? "pranua" : "refuzua"}.`;
}

function Toast({ njoftimi, largo }: { njoftimi: Njoftimi; largo: (id: number) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => largo(njoftimi.id), 5000);
    return () => window.clearTimeout(timer);
  }, [njoftimi.id, largo]);
  return <p className="panel" role="status" data-njoftimi={njoftimi.id}>{pergjigjja(njoftimi)}</p>;
}

export default function Njoftimet() {
  const router = useRouter();
  const tePare = useRef<Set<number> | null>(null);
  const lista = useRef<HTMLDetailsElement>(null);
  const poHapet = useRef(false);
  const [ngarkim, setNgarkim] = useState(false);
  const [gabimi, setGabimi] = useState("");
  const [toast, setToast] = useState<Njoftimi[]>([]);
  const largo = useCallback((id: number) => setToast((aktuale) => aktuale.filter((item) => item.id !== id)), []);
  const { gjendja, lidhja, rifresko } = useLeximiPeriodik<Njoftimi[]>(api, (njoftimet) => {
    if (!njoftimet) {
      tePare.current = null;
      setToast([]);
      return;
    }
    const historia = tePare.current;
    const teReja = historia ? njoftimet.filter((item) => !item.lexuar && !historia.has(item.id)) : [];
    tePare.current ??= new Set<number>();
    njoftimet.forEach(({ id }) => tePare.current?.add(id));
    if (teReja.length) setToast((aktuale) => [...aktuale, ...teReja]);
  });

  async function hap(id: number) {
    if (poHapet.current || lidhja || !navigator.onLine) return;
    poHapet.current = true;
    setNgarkim(true);
    setGabimi("");
    try {
      const pergjigjja = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
        signal: AbortSignal.timeout(12_000),
      });
      const teDhenat = await pergjigjja.json();
      if (!pergjigjja.ok) {
        setGabimi(teDhenat.mesazhi ?? mesazhiHapjes);
        return;
      }
      await rifresko.current();
      if (lista.current) lista.current.open = false;
      largo(id);
      router.push(`/udhetimi/${encodeURIComponent(teDhenat.rideId)}/kerkesa?kerkesa=${teDhenat.kerkesaId}`);
    } catch {
      setGabimi(mesazhiHapjes);
    } finally {
      poHapet.current = false;
      setNgarkim(false);
    }
  }

  if (!gjendja) return null;
  const palexuar = gjendja.filter((item) => !item.lexuar).length;

  return (
    <>
      <details className="notifications" ref={lista}>
        <summary className="panel-link">Njoftimet{!lidhja && <span aria-label={`${palexuar} të palexuara`}>{palexuar}</span>}</summary>
        <div className="panel panel-stack notification-list">
          {lidhja ? <p role="status">{lidhja}</p> : (
            <>
              {gjendja.length === 0 && <p>Ende nuk ke njoftime.</p>}
              {gabimi && <p role="alert">{gabimi}</p>}
              {gjendja.map((njoftimi) => (
                <div className="panel-stack notification-item" key={njoftimi.id}>
                  <p><strong>{pergjigjja(njoftimi)}</strong> {njoftimi.lexuar ? "E lexuar" : "E palexuar"}</p>
                  <p>{njoftimi.nisja} → {njoftimi.destinacioni}</p>
                  <button className="action action-outline" type="button" disabled={ngarkim} onClick={() => hap(njoftimi.id)}>
                    Hap kërkesën K-{njoftimi.kerkesa_id}
                  </button>
                </div>
              ))}
            </>
          )}
        </div>
      </details>
      <div className="notification-toasts" hidden={Boolean(lidhja)}>
        {toast.map((njoftimi) => <Toast key={njoftimi.id} njoftimi={njoftimi} largo={largo} />)}
      </div>
    </>
  );
}
