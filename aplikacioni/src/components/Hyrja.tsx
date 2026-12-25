"use client";

import { signIn, signOut } from "next-auth/react";

export default function Hyrja({ brenda }: { brenda: boolean }) {
  function vepro() {
    if (brenda) {
      void signOut({ callbackUrl: "/panel" });
    } else {
      void signIn("github", { callbackUrl: "/panel" });
    }
  }

  return (
    <button className="action action-outline" type="button" onClick={vepro}>
      {brenda ? "Dil nga llogaria" : "Hyr me GitHub"}
    </button>
  );
}
