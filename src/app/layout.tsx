import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {getCurrentUser} from "@/lib/auth/session";
import {AuthProvider} from "@/context/auth-context";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${SITE_NAME} – Descubre y sigue tus animes favoritos`,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: [
      "anime",
      "animes",
      "anime en español",
      "anime sub español",
      "animes en emisión",
      "últimos episodios anime",
      "buscar anime",
      "AnimeFlick",
    ],
    // Sin canonical global: cada página indexable define el suyo (si no, todas heredarían "/").
    manifest: "/manifest.json",
    icons: {
      icon: [{ url: "/favicon.ico" }, { url: "/logo_a_negro.png", type: "image/png" }],
      apple: "/logo_a_negro.png",
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_ES",
      title: `${SITE_NAME} – Descubre y sigue tus animes favoritos`,
      description: SITE_DESCRIPTION,
      images: [{ url: "/logo_a.png", alt: SITE_NAME }],
    },
    twitter: {
      card: "summary",
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      images: ["/logo_a.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // Pega aquí el código de verificación de Search Console (método "etiqueta HTML")
    // o define GOOGLE_SITE_VERIFICATION en las variables del Worker.
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

    const user = await getCurrentUser();
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <AuthProvider initialUser={user}>{children}</AuthProvider>
      </body>
    </html>
  );
}
