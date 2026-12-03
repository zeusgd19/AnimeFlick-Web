// src/app/genero/[genero]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogListing from "@/components/Catalog/catalog-listing";
import { GENRES, TYPES } from "@/lib/seo/catalog";

type Props = {
    params: Promise<{ genero: string }>;
    searchParams: Promise<{ page?: string }>;
};

// Solo existen los géneros conocidos: cualquier otro da 404 real en el enrutado
// (el loading.tsx raíz haría que un notFound() dentro de la página respondiera 200).
export const dynamicParams = false;
export function generateStaticParams() {
    return Object.keys(GENRES).map((genero) => ({ genero }));
}

const intro = (label: string) =>
    `Los mejores animes de ${label.toLowerCase()}: series, películas y OVAs del género ${label.toLowerCase()} ordenados alfabéticamente. Descúbrelos y añádelos a tu lista en AnimeFlick.`;

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
    const { genero } = await params;
    const label = GENRES[genero];
    if (!label) notFound();
    const page = Math.max(1, Number((await searchParams)?.page ?? 1));

    return {
        title: page > 1 ? `Anime de ${label} – página ${page}` : `Anime de ${label}`,
        description: intro(label),
        alternates: { canonical: `/genero/${genero}` },
        openGraph: { title: `Anime de ${label}`, description: intro(label), url: `/genero/${genero}` },
        robots: page > 1 ? { index: false, follow: true } : undefined,
    };
}

export default async function GeneroPage({ params, searchParams }: Props) {
    const { genero } = await params;
    const label = GENRES[genero];
    if (!label) notFound();
    const page = Math.max(1, Number((await searchParams)?.page ?? 1));

    const related = [
        ...Object.entries(GENRES)
            .filter(([k]) => k !== genero)
            .slice(0, 12)
            .map(([k, l]) => ({ href: `/genero/${k}`, label: l })),
        ...TYPES.map((t) => ({ href: t.path, label: t.title })),
    ];

    return (
        <CatalogListing
            title={`Anime de ${label}`}
            description={intro(label)}
            basePath={`/genero/${genero}`}
            filter={{ genres: [genero] }}
            page={page}
            related={related}
        />
    );
}
