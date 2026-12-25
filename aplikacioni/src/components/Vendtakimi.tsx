"use client";

import { type FormEvent, useId, useState } from "react";

type Leximi =
  | { gjendja: "idle" | "loading" | "denied" | "timeout" }
  | { gjendja: "success"; saktesia: number }
  | { gjendja: "unavailable"; paMbeshtetje: boolean };

const mesazhet: Record<Leximi["gjendja"], string> = {
  idle: "Vendndodhja kërkohet kur shtyp butonin.",
  loading: "Po merret vendndodhja…",
  success: "Pozicioni u mor.",
  denied: "Leja për vendndodhjen u refuzua. Mund ta shkruash vendtakimin ose të provosh përsëri.",
  timeout: "Koha për leximin e vendndodhjes mbaroi. Provo përsëri ose shkruaj vendtakimin.",
  unavailable: "Pozicioni nuk u gjet. Provo përsëri ose shkruaj vendtakimin.",
};

export default function Vendtakimi() {
  const id = useId();
  const [teksti, vendosTekstin] = useState("");
  const [konfirmuar, vendosKonfirmimin] = useState("");
  const [bosh, vendosBosh] = useState(false);
  const [leximi, vendosLeximin] = useState<Leximi>({ gjendja: "idle" });

  function konfirmo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const vendtakimi = teksti.trim();
    if (!vendtakimi) {
      vendosBosh(true);
      return;
    }

    vendosKonfirmimin(vendtakimi);
    vendosBosh(false);
  }

  function lexoVendndodhjen() {
    if (leximi.gjendja === "loading") return;

    const geolocation = navigator.geolocation;
    if (typeof geolocation?.getCurrentPosition !== "function") {
      vendosLeximin({ gjendja: "unavailable", paMbeshtetje: true });
      return;
    }

    vendosLeximin({ gjendja: "loading" });

    try {
      geolocation.getCurrentPosition(
        ({ coords }) => vendosLeximin({ gjendja: "success", saktesia: Math.round(coords.accuracy) }),
        ({ code }) => {
          switch (code) {
            case 1:
              vendosLeximin({ gjendja: "denied" });
              break;
            case 3:
              vendosLeximin({ gjendja: "timeout" });
              break;
            default:
              vendosLeximin({ gjendja: "unavailable", paMbeshtetje: false });
          }
        },
        { timeout: 10_000, maximumAge: 0 },
      );
    } catch {
      vendosLeximin({ gjendja: "unavailable", paMbeshtetje: false });
    }
  }

  const mesazhi = leximi.gjendja === "unavailable" && leximi.paMbeshtetje
    ? "Shfletuesi nuk e mbështet vendndodhjen. Shkruaj vendtakimin."
    : mesazhet[leximi.gjendja];

  return (
    <section className="meeting-point panel-stack" aria-labelledby={`${id}-heading`}>
      <h3 id={`${id}-heading`}>Vendtakimi im</h3>
      <button
        className="action action-outline"
        type="button"
        data-testid="locate-me"
        onClick={lexoVendndodhjen}
        disabled={leximi.gjendja === "loading"}
      >
        Përdor vendndodhjen time
      </button>
      <div role="status" className="meeting-note">
        <p data-testid="location-status" data-state={leximi.gjendja}>{mesazhi}</p>
        <p data-testid="location-accuracy">
          {leximi.gjendja === "success" && `Saktësia rreth ${leximi.saktesia} m`}
        </p>
      </div>

      <form className="meeting-form" onSubmit={konfirmo} noValidate>
        <label htmlFor={`${id}-input`}>Shkruaj vendtakimin</label>
        <input
          id={`${id}-input`}
          type="text"
          data-testid="meeting-input"
          value={teksti}
          placeholder="p.sh. Biblioteka"
          autoComplete="off"
          required
          aria-invalid={bosh}
          aria-describedby={`${id}-error`}
          onChange={(event) => {
            vendosTekstin(event.currentTarget.value);
            vendosBosh(false);
          }}
        />
        <p id={`${id}-error`} className="meeting-error" data-testid="meeting-error" aria-live="polite">
          {bosh && "Shkruaj vendtakimin para konfirmimit."}
        </p>
        <button className="action action-outline" type="submit" data-testid="confirm-meeting">
          Konfirmo në telefon
        </button>
      </form>

      <div role="status">
        <p className="meeting-note">Vendtakimi i konfirmuar</p>
        <p data-testid="confirmed-meeting"><strong>{konfirmuar || "Ende pa zgjedhje"}</strong></p>
      </div>
      <p className="meeting-note">Zgjedhja vlen vetëm në këtë faqe.</p>
    </section>
  );
}
