"use server";

import { idNgaSesioni } from "@/lib/auth";
import { shtoPreferimin, type GjendjaEPreferimeve } from "@/lib/preferimet";

type Rezultati = { statusi: "sukses"; gjendja: GjendjaEPreferimeve } | { statusi: "hyr" | "gabim" };

export async function ruajPreferimin(rideId: string): Promise<Rezultati> {
  try {
    const githubId = await idNgaSesioni();
    if (!githubId) return { statusi: "hyr" };
    if (typeof rideId !== "string" || !rideId) return { statusi: "gabim" };

    const gjendja = await shtoPreferimin(githubId, rideId);
    return { statusi: "sukses", gjendja };
  } catch {
    return { statusi: "gabim" };
  }
}
