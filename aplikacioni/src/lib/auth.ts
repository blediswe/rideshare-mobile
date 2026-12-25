import "server-only";
import { getServerSession, type NextAuthOptions } from "next-auth";
import GitHub from "next-auth/providers/github";
import { getSql } from "./db";

export function merrKonfiguriminAuth(): NextAuthOptions | null {
  const clientId = process.env.GITHUB_ID?.trim();
  const clientSecret = process.env.GITHUB_SECRET?.trim();
  const secret = process.env.NEXTAUTH_SECRET?.trim();

  if (!clientId || !clientSecret || !secret) {
    return null;
  }

  return {
    providers: [GitHub({ clientId, clientSecret })],
    secret,
    session: { strategy: "jwt" },
    pages: { signIn: "/panel", error: "/panel" },
    logger: { error: (code) => console.error("[next-auth]", code) },
    callbacks: {
      async signIn({ account, user }) {
        const id = account?.provider === "github" ? account.providerAccountId : "";
        if (!/^[1-9][0-9]*$/.test(id)) {
          return false;
        }

        const emri = user.name?.trim() || "Përdorues GitHub";
        try {
          const sql = getSql();
          await sql`
            INSERT INTO profilet (github_id, emri)
            VALUES (${id}, ${emri})
            ON CONFLICT (github_id) DO UPDATE SET emri = EXCLUDED.emri
          `;
        } catch {
          return "/panel?error=profil";
        }

        return true;
      },
      jwt({ token, account }) {
        return account?.provider === "github" ? { sub: account.providerAccountId } : token;
      },
      session({ session, token }) {
        return { ...session, user: token.sub ? { id: token.sub } : undefined };
      },
    },
  };
}

export async function idNgaSesioni(konfigurimi = merrKonfiguriminAuth()) {
  if (!konfigurimi) {
    return null;
  }

  const sesioni = await getServerSession(konfigurimi);
  return sesioni?.user?.id ?? null;
}
