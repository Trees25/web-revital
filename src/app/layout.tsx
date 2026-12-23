import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Revital90",
  description: "Agenda tu consultoría gratuita y recibe tu diagnóstico inicial.",
  openGraph: {
    title: "Revital90",
    description: "Agenda tu consultoría gratuita y recibe tu diagnóstico inicial.",
    images: ["/og.jpg"], // imagen de 1200x630 en /public
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        {children}
        <body className={`${inter.className} antialiased`}>
          {children}
          <link
            rel="stylesheet"
            href="https://assets.calendly.com/assets/external/widget.css"
            precedence="default"
          />
          <Script
            src="https://assets.calendly.com/assets/external/widget.js"
            strategy="lazyOnload"
          />
        </body>
      </body>
    </html>
  );
}