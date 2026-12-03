// src/app/sitemap.ts
// Solo páginas públicas e indexables. /watch está bloqueado en robots; las fichas /anime/ se incluyen
// para los animes en emisión (el resto los descubre Google desde los listados de género/tipo).
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site";
import { GENRES, TYPES } from "@/lib/seo/catalog";
import { fetchAnimesOnAir } from "@/lib/providers/anime";
import { animePath } from "@/lib/utils/slug";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const base = await getSiteUrl();
    const now = new Date();

    let onAir: { slug: string }[] = [];
    try {
        const res = await fetchAnimesOnAir();
        onAir = (res?.data ?? []).filter((a: { slug?: string }) => !!a?.slug);
    } catch {
        onAir = [];
    }

    return [
        { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
        ...TYPES.map((t) => ({
            url: `${base}${t.path}`,
            lastModified: now,
            changeFrequency: "daily" as const,
            priority: 0.8,
        })),
        ...Object.keys(GENRES).map((g) => ({
            url: `${base}/genero/${g}`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.7,
        })),
        ...onAir.map((a) => ({
            url: `${base}${animePath(a.slug)}`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.6,
        })),
        { url: `${base}/search`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
        { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
        { url: `${base}/register`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
        { url: `${base}/login`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
        { url: `${base}/legal`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
        { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
    ];
}
