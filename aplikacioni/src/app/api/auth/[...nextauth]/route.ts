import NextAuth from "next-auth";
import type { NextRequest } from "next/server";
import { merrKonfiguriminAuth } from "@/lib/auth";

async function hyrja(
  request: NextRequest,
  context: RouteContext<"/api/auth/[...nextauth]">,
): Promise<Response> {
  const konfigurimi = merrKonfiguriminAuth();
  if (!konfigurimi) {
    return Response.json({ error: "Hyrja me GitHub nuk është konfiguruar." }, { status: 503 });
  }

  return NextAuth(request, context, konfigurimi);
}

export { hyrja as GET, hyrja as POST };
