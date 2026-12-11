// src/app/robots.ts
// Sustituye a public/robots.txt para poder apuntar al sitemap con el dominio real.
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site";

// Crawlers que recopilan contenido para entrenar IA. No aportan visitas desde Google
// y GPTBot llegó a generar ~220k peticiones/semana (casi toda la CPU de los Workers).
// Los buscadores (Googlebot, Bingbot) y los agentes de búsqueda (OAI-SearchBot,
// ChatGPT-User) siguen permitidos.
const AI_TRAINING_BOTS = [
    "GPTBot",
    "CCBot",
    "Bytespider",
    "meta-externalagent",
    "Amazonbot",
    "anthropic-ai",
    "ClaudeBot",
    "Google-Extended",
    "Applebot-Extended",
    "PerplexityBot",
    "cohere-ai",
    "Diffbot",
    "omgili",
    "ImagesiftBot",
];

export default async function robots(): Promise<MetadataRoute.Robots> {
    const base = await getSiteUrl();

    return {
        rules: [
            { userAgent: AI_TRAINING_BOTS, disallow: "/" },
            {
                userAgent: "*",
                allow: ["/", "/anime/", "/search$", "/login", "/register"],
                disallow: [
                    // Reproductor: fuera de Google (anti-DMCA). Las fichas /anime/ sí se indexan.
                    "/watch/",
                    // Rutas internas / privadas (sin barra final: así cubren también "/soporte")
                    "/api/",
                    "/admin",
                    "/me",
                    "/u/",
                    "/soporte",
                    "/confirm-email",
                    "/verify-email",
                    // Búsquedas internas con parámetros: infinitas combinaciones, contenido duplicado
                    "/search?",
                    // Parámetros que generan duplicados
                    "/*?type=",
                    "/*?page=",
                    "/*&page=",
                    // Peticiones internas de React Server Components
                    "/*?_rsc=",
                    "/*&_rsc=",
                ],
            },
        ],
        sitemap: `${base}/sitemap.xml`,
    };
}
