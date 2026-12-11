// src/lib/seo/site.ts
import "server-only";
import { headers } from "next/headers";

export const SITE_NAME = "AnimeFlick";
/** Otras formas de escribir el nombre (datos estructurados): ayudan a Google a reconocer la marca. */
export const SITE_ALT_NAMES = ["Anime Flick"];
export const SITE_DESCRIPTION =
    "AnimeFlick: descubre, busca y sigue tus animes favoritos. Últimos episodios, animes en emisión, géneros y tu progreso en un solo sitio.";

/**
 * URL pública del sitio (sin barra final).
 * 1) SITE_URL si está definida (en wrangler.jsonc → vars; se lee en tiempo de ejecución).
 * 2) Si no, se deduce del host de la petición, igual que en providers/anime.ts (útil en local).
 */
export async function getSiteUrl(): Promise<string> {
    const fromEnv = process.env.SITE_URL;
    if (fromEnv) return fromEnv.replace(/\/+$/, "");

    const h = await headers();
    const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
    const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
    return `${proto}://${host}`;
}

/** Metadatos para páginas que no deben aparecer en Google. */
export const NO_INDEX = {
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
} as const;
