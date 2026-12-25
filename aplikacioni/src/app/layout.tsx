import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AAB RideShare",
    template: "%s · AAB RideShare",
  },
  description: "Udhëtime demonstruese drejt kampusit AAB.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sq">
      <body>
        <header className="site-header">
          <div className="shell brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>RideShare <span className="brand-campus">AAB</span></span>
            <Link className="panel-link" href="/panel">Paneli im</Link>
          </div>
        </header>
        <main className="shell page">{children}</main>
      </body>
    </html>
  );
}
