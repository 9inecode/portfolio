import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { profile } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fidelgnz.tech"),
  alternates: { canonical: "/" },
  title: `${profile.name} — Videojuegos, sistemas para negocios y páginas web`,
  description:
    "Desarrollador creativo: videojuegos, sistemas a medida para negocios y páginas web que se sienten vivas. De la idea al lanzamiento.",
  keywords: [
    "desarrollador",
    "videojuegos",
    "sistemas para negocios",
    "páginas web",
    "portfolio",
    "software a medida",
  ],
  openGraph: {
    title: `${profile.name} — Desarrollador creativo`,
    description:
      "Videojuegos, sistemas para negocios y páginas web. De la idea al lanzamiento.",
    url: "https://fidelgnz.tech",
    type: "website",
    locale: "es_ES",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF6EC",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
