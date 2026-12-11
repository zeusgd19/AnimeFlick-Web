// src/app/genero/[genero]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogListing from "@/components/Catalog/catalog-listing";
import { GENRES, TYPES } from "@/lib/seo/catalog";
import { genreContent } from "@/lib/seo/genre-content";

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

/** Los 12 géneros siguientes en la lista (rotando), para repartir el enlazado interno entre todos. */
function relatedGenres(genero: string) {
    const keys = Object.keys(GENRES);
    const i = keys.indexOf(genero);
    return Array.from({ length: 12 }, (_, n) => keys[(i + 1 + n) % keys.length]);
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
    const { genero } = await params;
    const label = GENRES[genero];
    if (!label) notFound();
    const page = Math.max(1, Number((await searchParams)?.page ?? 1));
    const c = genreContent(genero, label);

    return {
        title: page > 1 ? `${c.h1} – página ${page}` : `${c.h1}: series y películas`,
        description: c.lead,
        alternates: { canonical: `/genero/${genero}` },
        openGraph: { title: c.h1, description: c.lead, url: `/genero/${genero}` },
        robots: page > 1 ? { index: false, follow: true } : undefined,
    };
}

export default async function GeneroPage({ params, searchParams }: Props) {
    const { genero } = await params;
    const label = GENRES[genero];
    if (!label) notFound();
    const page = Math.max(1, Number((await searchParams)?.page ?? 1));

    const c = genreContent(genero, label);
    const related = [
        ...relatedGenres(genero).map((k) => ({ href: `/genero/${k}`, label: GENRES[k] })),
        ...TYPES.map((t) => ({ href: t.path, label: t.title })),
    ];

    return (
        <CatalogListing
            title={c.h1}
            description={c.body}
            basePath={`/genero/${genero}`}
            filter={{ genres: [genero] }}
            page={page}
            related={related}
        />
    );
}
