import { eshteIdNumerike, kaOrigjineTeLejuar, pergjigjuPrivatisht as pergjigju } from "@/lib/api-private";
import { idNgaSesioni } from "@/lib/auth";
import { lexoKerkesen, lexoKerkesatEShoferit, shkruajKerkesen } from "@/lib/kerkesat";
import { lexoProfilin } from "@/lib/lejet";
import type { VeprimiIKerkeses } from "@/lib/llojet-kerkesat";

const paSesioni = "Hyr me GitHub për të përdorur kërkesat.";
const paLeje = "Nuk ke leje për këtë veprim.";
const gabimDb = "Kërkesat nuk janë të disponueshme. Provo përsëri.";

export async function GET(request: Request) {
  try {
    const githubId = await idNgaSesioni();
    if (!githubId) return pergjigju({ mesazhi: paSesioni }, 401);

    const rideId = new URL(request.url).searchParams.get("rideId");
    const profili = await lexoProfilin(githubId);
    if (rideId === null) {
      if (profili?.roli !== "shofer") return pergjigju({ mesazhi: paLeje }, 403);
      return pergjigju(await lexoKerkesatEShoferit(githubId));
    }

    const gjendja = await lexoKerkesen(rideId, githubId);
    if (!gjendja && profili?.roli !== "udhetar") return pergjigju({ mesazhi: paLeje }, 403);
    return gjendja ? pergjigju(gjendja) : pergjigju({ mesazhi: "Udhëtimi mungon." }, 404);
  } catch {
    return pergjigju({ mesazhi: gabimDb }, 503);
  }
}

function lexoVeprimin(body: unknown): VeprimiIKerkeses | null {
  if (!body || typeof body !== "object") return null;
  const fusha = Object.keys(body).length;
  if (fusha === 1 && "rideId" in body && typeof body.rideId === "string" && body.rideId.trim()) {
    return { rideId: body.rideId };
  }
  if (fusha === 2 && "requestId" in body && eshteIdNumerike(body.requestId) && "decision" in body
    && (body.decision === "accept" || body.decision === "reject")) {
    return { requestId: body.requestId, decision: body.decision };
  }
  return null;
}

export async function POST(request: Request) {
  if (!kaOrigjineTeLejuar(request)) {
    return pergjigju({ mesazhi: paLeje }, 403);
  }

  try {
    const githubId = await idNgaSesioni();
    if (!githubId) return pergjigju({ mesazhi: paSesioni }, 401);

    const veprimi = lexoVeprimin(await request.json().catch(() => null));
    if (!veprimi) return pergjigju({ mesazhi: "Kërkesë e pavlefshme." }, 400);

    const rezultati = await shkruajKerkesen(githubId, veprimi);
    switch (rezultati) {
      case "ruajtur": return pergjigju({ ok: true });
      case "ndaluar": return pergjigju({ mesazhi: paLeje }, 403);
      case "mungon": return pergjigju({ mesazhi: "Udhëtimi ose kërkesa mungon." }, 404);
      case "plot": return pergjigju({ mesazhi: "Nuk ka vende të lira." }, 409);
      case "vendosur": return pergjigju({ mesazhi: "Kërkesa ka marrë tashmë një vendim." }, 409);
      default: return pergjigju({ mesazhi: gabimDb }, 503);
    }
  } catch {
    return pergjigju({ mesazhi: gabimDb }, 503);
  }
}
