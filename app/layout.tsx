import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DQ Code | Sistema POS y facturación electrónica SRI en Ecuador",
  description:
    "Sistema POS para restaurantes con facturación electrónica SRI, inventario y reportes. Herramientas SRI gratis y desarrollo de sitios web en Quito, Ecuador.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
