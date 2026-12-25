import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Njoftimet from "@/components/Njoftimet";
import Pwa from "@/components/Pwa";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AAB RideShare",
    template: "%s · AAB RideShare",
  },
  description: "Udhëtime demonstruese drejt kampusit AAB.",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = { themeColor: "#17382a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sq">
      <body>
        <header className="site-header">
          <div className="shell brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>RideShare <span className="brand-campus">AAB</span></span>
            <Link className="panel-link" href="/panel">Paneli im</Link>
            <Njoftimet />
          </div>
        </header>
        <main className="shell page">
          <Pwa />
          {children}
        </main>
      </body>
    </html>
  );
}
