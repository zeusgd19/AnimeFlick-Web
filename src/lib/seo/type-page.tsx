// src/lib/seo/type-page.tsx
// Genera metadata + página para /series, /peliculas, /ovas y /especiales.
import type { Metadata } from "next";
import CatalogListing from "@/components/Catalog/catalog-listing";
import { GENRES, TYPES } from "@/lib/seo/catalog";
import type { RealAnimeType } from "@/types/anime";

type Props = { searchParams: Promise<{ page?: string }> };

export function typePage(type: RealAnimeType) {
    const t = TYPES.find((x) => x.type === type)!;

    async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
        const page = Math.max(1, Number((await searchParams)?.page ?? 1));
        return {
            title: page > 1 ? `${t.title} – página ${page}` : t.title,
            description: t.description,
            alternates: { canonical: t.path },
            openGraph: { title: t.title, description: t.description, url: t.path },
            robots: page > 1 ? { index: false, follow: true } : undefined,
        };
    }

    async function Page({ searchParams }: Props) {
        const page = Math.max(1, Number((await searchParams)?.page ?? 1));
        const related = [
            ...TYPES.filter((x) => x.type !== type).map((x) => ({ href: x.path, label: x.title })),
            ...Object.entries(GENRES)
                .slice(0, 12)
                .map(([k, l]) => ({ href: `/genero/${k}`, label: l })),
        ];
        return (
            <CatalogListing
                title={t.title}
                description={t.description}
                basePath={t.path}
                filter={{ types: [type] }}
                page={page}
                related={related}
            />
        );
    }

    return { generateMetadata, Page };
}
