// src/app/robots.ts
// Sustituye a public/robots.txt para poder apuntar al sitemap con el dominio real.
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
    const base = await getSiteUrl();

    return {
        rules: [
            {
                userAgent: "*",
                allow: ["/", "/anime/", "/search", "/login", "/register"],
                disallow: [
                    // Reproductor: fuera de Google (anti-DMCA). Las fichas /anime/ sí se indexan.
                    "/watch/",
                    // Rutas internas / privadas
                    "/api/",
                    "/me/",
                    "/u/",
                    "/soporte/",
                    "/confirm-email/",
                    "/verify-email/",
                    // Parámetros que generan duplicados
                    "/*?type=",
                    "/*?page=",
                    "/*&page=",
                ],
            },
        ],
        sitemap: `${base}/sitemap.xml`,
    };
}
