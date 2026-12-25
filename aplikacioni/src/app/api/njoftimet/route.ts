import { eshteIdNumerike, kaOrigjineTeLejuar, pergjigjuPrivatisht as pergjigju } from "@/lib/api-private";
import { idNgaSesioni } from "@/lib/auth";
import { hapNjoftimin, lexoNjoftimet } from "@/lib/njoftimet";

const paSesioni = "Hyr me GitHub për të parë njoftimet.";

export async function GET() {
  try {
    const githubId = await idNgaSesioni();
    if (!githubId) return pergjigju({ mesazhi: paSesioni }, 401);
    return pergjigju(await lexoNjoftimet(githubId));
  } catch {
    return pergjigju({ mesazhi: "Njoftimet nuk u ngarkuan." }, 503);
  }
}

export async function POST(request: Request) {
  if (!kaOrigjineTeLejuar(request)) return pergjigju({ mesazhi: "Veprimi nuk lejohet." }, 403);
  try {
    const githubId = await idNgaSesioni();
    if (!githubId) return pergjigju({ mesazhi: paSesioni }, 401);
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Object.keys(body).length !== 1 || !("id" in body) || !eshteIdNumerike(body.id)) {
      return pergjigju({ mesazhi: "ID e njoftimit është e pavlefshme." }, 400);
    }
    const kerkesa = await hapNjoftimin(githubId, body.id);
    return kerkesa ? pergjigju(kerkesa) : pergjigju({ mesazhi: "Njoftimi nuk u gjet." }, 404);
  } catch {
    return pergjigju({ mesazhi: "Njoftimi nuk u hap. Provo përsëri." }, 503);
  }
}
