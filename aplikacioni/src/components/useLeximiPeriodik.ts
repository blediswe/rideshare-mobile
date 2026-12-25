"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

const offline = "Je offline. Gjendja mund të ketë ndryshuar.";
const gabimLeximi = "Gjendja nuk u përditësua. Po provojmë përsëri.";

export function useLeximiPeriodik<T>(endpoint: string, pasLeximit?: (gjendja: T | null) => void, rifreskoNeFokus = false) {
  const [gjendja, setGjendja] = useState<T | null>(null);
  const [lidhja, setLidhja] = useState("");
  const rifresko = useRef<() => Promise<void>>(async () => {});
  const publiko = useEffectEvent((teDhenat: T | null) => {
    setGjendja(teDhenat);
    pasLeximit?.(teDhenat);
  });

  useEffect(() => {
    let leximi: AbortController | undefined;
    let paSesioni = false;

    async function lexo() {
      if (leximi || paSesioni || !navigator.onLine) return;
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
          paSesioni = pergjigjja.status === 401;
          if ([401, 403, 404].includes(pergjigjja.status)) publiko(null);
          setLidhja(teDhenat.mesazhi ?? gabimLeximi);
          return;
        }
        publiko(teDhenat);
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
    if (rifreskoNeFokus) window.addEventListener("focus", lexo);
    const nisja = window.setTimeout(() => {
      if (!navigator.onLine) shfaqOffline();
    }, 0);

    return () => {
      nderpritLeximin();
      window.clearTimeout(nisja);
      window.clearInterval(intervali);
      window.removeEventListener("online", rilexo);
      window.removeEventListener("offline", shfaqOffline);
      if (rifreskoNeFokus) window.removeEventListener("focus", lexo);
      rifresko.current = async () => {};
    };
  }, [endpoint, rifreskoNeFokus]);

  return { gjendja, lidhja, rifresko };
}
