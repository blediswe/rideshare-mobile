"use client";

import { useRef, useState } from "react";
import type { VeprimiIKerkeses } from "@/lib/llojet-kerkesat";
import { useLeximiPeriodik } from "./useLeximiPeriodik";

const api = "/api/kerkesat";
const gabimRuajtjeje = "Veprimi nuk u konfirmua. Kontrollo gjendjen dhe provo përsëri.";

export function useKerkesat<T>(rideId?: string, pasLeximit?: (gjendja: T | null) => void) {
  const endpoint = rideId === undefined ? api : `${api}?rideId=${encodeURIComponent(rideId)}`;
  const { gjendja, lidhja, rifresko } = useLeximiPeriodik<T>(endpoint, pasLeximit, rideId === undefined);
  const [mesazhi, setMesazhi] = useState("");
  const [dukeRuajtur, setDukeRuajtur] = useState(false);
  const shkrimi = useRef(false);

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
