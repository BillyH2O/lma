import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lma-industries.com";

export const metadata: Metadata = {
  title: "LMA Industries - Technologie optimisée pour préserver l'eau",
  description: "Une solution complète pour des stations plus performantes, plus durables à moindre coûts.",
  keywords: ["traitement d'eau", "stations de traitement", "technologie eau", "LMA Industries", "eau potable", "filtration"],
  authors: [{ name: "LMA Industries" }],
  creator: "LMA Industries",
  publisher: "LMA Industries",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "LMA Industries",
    title: "LMA Industries - Technologie optimisée pour préserver l'eau",
    description: "Une solution complète pour des stations plus performantes, plus durables à moindre coûts.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "LMA Industries Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LMA Industries - Technologie optimisée pour préserver l'eau",
    description: "Une solution complète pour des stations plus performantes, plus durables à moindre coûts.",
    images: ["/logo.png"],
  },
  icons: {
    icon: [
      { url: "/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/logo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/logo.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${lexend.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
