"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Burimi = "pritje" | "server" | "cache" | "offline" | "gabim";

const gjendjet: Record<Burimi, string> = {
  pritje: "Po kontrollohet lidhja.",
  server: "Online · Lista nga serveri",
  cache: "Serveri nuk u arrit. Kopja mund të jetë e vjetër.",
  offline: "Pa internet · Vetëm lexim i kopjes së ruajtur",
  gabim: "Lista nuk u sinkronizua.",
};

export default function Pwa() {
  const [burimi, vendosBurimin] = useState<Burimi>("pritje");
  const [koha, vendosKohen] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/java-08-test") return;

    const kerkesa = new AbortController();
    let leximi: Promise<boolean> | undefined;

    async function lexo() {
      try {
        const response = await fetch("/api/udhetimet", {
          cache: "no-store",
          credentials: "omit",
          redirect: "error",
          signal: kerkesa.signal,
        });
        const burimiIPergjigjes = response.headers.get("X-RideShare-Source");
        if (!response.ok || (burimiIPergjigjes !== "server" && burimiIPergjigjes !== "cache")) {
          throw new Error("Lista nuk u lexua");
        }

        const ngaKopja = burimiIPergjigjes === "cache";
        const ruajtur = response.headers.get("X-RideShare-Saved-At");
        if (!kerkesa.signal.aborted) {
          if (ruajtur && Number.isFinite(Date.parse(ruajtur))) vendosKohen(ruajtur);
          vendosBurimin(navigator.onLine ? (ngaKopja ? "cache" : "server") : "offline");
        }
        return !ngaKopja && !kerkesa.signal.aborted;
      } catch {
        if (!kerkesa.signal.aborted) vendosBurimin(navigator.onLine ? "gabim" : "offline");
        return false;
      }
    }

    function sinkronizo() {
      leximi ??= lexo().finally(() => { leximi = undefined; });
      return leximi;
    }

    function kontrollo() {
      if (!kerkesa.signal.aborted) void sinkronizo();
    }

    function paInternet() {
      vendosBurimin("offline");
    }

    async function rikthimi() {
      vendosBurimin("pritje");
      if (leximi) await leximi;
      if (kerkesa.signal.aborted) return;

      if (await sinkronizo() && navigator.onLine && pathname === "/") router.refresh();
    }

    const worker = navigator.serviceWorker;
    window.addEventListener("offline", paInternet);
    window.addEventListener("online", rikthimi);
    worker?.addEventListener("controllerchange", kontrollo);

    if (!worker || worker.controller) {
      kontrollo();
    } else {
      void worker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(kontrollo);
    }

    return () => {
      kerkesa.abort();
      window.removeEventListener("offline", paInternet);
      window.removeEventListener("online", rikthimi);
      worker?.removeEventListener("controllerchange", kontrollo);
    };
  }, [pathname, router]);

  if (pathname === "/java-08-test") return null;

  return (
    <aside className="sync-status" aria-label="Gjendja e lidhjes">
      <div role="status">
        <p>{gjendjet[burimi]}</p>
        <p>Sinkronizimi i fundit {koha ? <time dateTime={koha}>{new Date(koha).toLocaleString("sq-AL", { hour12: false })}</time> : "—"}</p>
      </div>
      <a href="/offline.html">Lista offline</a>
    </aside>
  );
}
