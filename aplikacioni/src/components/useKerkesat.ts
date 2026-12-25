"use client";

import { useEffect, useRef, useState } from "react";
import type { VeprimiIKerkeses } from "@/lib/llojet-kerkesat";

const api = "/api/kerkesat";
const offline = "Je offline. Gjendja mund të ketë ndryshuar.";
const gabimLeximi = "Gjendja nuk u përditësua. Po provojmë përsëri.";
const gabimRuajtjeje = "Veprimi nuk u konfirmua. Kontrollo gjendjen dhe provo përsëri.";

export function useKerkesat<T>(rideId?: string) {
  const endpoint = rideId === undefined ? api : `${api}?rideId=${encodeURIComponent(rideId)}`;
  const [gjendja, setGjendja] = useState<T | null>(null);
  const [lidhja, setLidhja] = useState("");
  const [mesazhi, setMesazhi] = useState("");
  const [dukeRuajtur, setDukeRuajtur] = useState(false);
  const shkrimi = useRef(false);
  const rifresko = useRef<() => Promise<void>>(async () => {});

  useEffect(() => {
    let leximi: AbortController | undefined;

    async function lexo() {
      if (leximi || !navigator.onLine) return;
      const kerkesa = new AbortController();
      leximi = kerkesa;
      try {
        const pergjigjja = await fetch(endpoint, {
          cache: "no-store",
          signal: AbortSignal.any([kerkesa.signal, AbortSignal.timeout(12_000)]),
        });
        const teDhenat = await pergjigjja.json();
        if (kerkesa.signal.aborted) return;
        if (!pergjigjja.ok) {
          if ([401, 403, 404].includes(pergjigjja.status)) setGjendja(null);
          setLidhja(teDhenat.mesazhi ?? gabimLeximi);
          return;
        }
        setGjendja(teDhenat);
        setLidhja("");
      } catch {
        if (!kerkesa.signal.aborted) setLidhja(navigator.onLine ? gabimLeximi : offline);
      } finally {
        if (leximi === kerkesa) leximi = undefined;
      }
    }

    function nderpritLeximin() {
      leximi?.abort();
      leximi = undefined;
    }

    async function rilexo() {
      nderpritLeximin();
      await lexo();
    }

    function shfaqOffline() {
      nderpritLeximin();
      setLidhja(offline);
    }

    rifresko.current = rilexo;
    if (navigator.onLine) void lexo();
    const intervali = window.setInterval(lexo, 5000);
    window.addEventListener("online", rilexo);
    window.addEventListener("offline", shfaqOffline);
    // Start offline pages with the same status as a subsequent disconnect.
    const nisja = window.setTimeout(() => {
      if (!navigator.onLine) shfaqOffline();
    }, 0);

    return () => {
      nderpritLeximin();
      window.clearTimeout(nisja);
      window.clearInterval(intervali);
      window.removeEventListener("online", rilexo);
      window.removeEventListener("offline", shfaqOffline);
      rifresko.current = async () => {};
    };
  }, [endpoint]);

  async function dergo(veprimi: VeprimiIKerkeses) {
    if (shkrimi.current || lidhja || !navigator.onLine) return;
    shkrimi.current = true;
    setDukeRuajtur(true);
    setMesazhi("");
    try {
      const pergjigjja = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(veprimi),
        signal: AbortSignal.timeout(12_000),
      });
      if (!pergjigjja.ok) {
        const { mesazhi } = await pergjigjja.json();
        setMesazhi(mesazhi ?? gabimRuajtjeje);
      }
    } catch {
      setMesazhi(gabimRuajtjeje);
    } finally {
      await rifresko.current();
      shkrimi.current = false;
      setDukeRuajtur(false);
    }
  }

  return { gjendja, lidhja, mesazhi, dukeRuajtur, dergo };
}
