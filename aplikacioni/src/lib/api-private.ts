export function pergjigjuPrivatisht(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

export function kaOrigjineTeLejuar(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && URL.canParse(origin) && new URL(origin).host === request.headers.get("host"));
}

export function eshteIdNumerike(id: unknown): id is number {
  return typeof id === "number" && Number.isInteger(id) && id > 0 && id <= 2147483647;
}
