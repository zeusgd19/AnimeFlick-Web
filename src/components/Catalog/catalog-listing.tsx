// src/components/Catalog/catalog-listing.tsx
// Listado indexable (género o tipo) con H1, texto propio, migas de pan y paginación.
import Link from "next/link";
import Header from "@/components/Header/header";
import Footer from "@/components/Footer/footer";
import AnimeCard from "@/components/AnimeCard/anime-card";
import { Pagination } from "@/components/Pagination/pagination";
import { fetchAnimesByFilter, type AnimeFilterParams } from "@/lib/providers/anime";
import type { FilteredAnime, FilteredAnimesResponse } from "@/types/anime";
import { getSiteUrl } from "@/lib/seo/site";

export default async function CatalogListing({
    title,
    description,
    basePath,
    filter,
    page,
    related,
}: {
    title: string;
    description: string;
    basePath: string;
    filter: Omit<AnimeFilterParams, "page">;
    page: number;
    related?: { href: string; label: string }[];
}) {
    const results: FilteredAnimesResponse | null = await fetchAnimesByFilter({
        order: "title",
        ...filter,
        page,
    });
    const media = results?.data?.media ?? [];

    const siteUrl = await getSiteUrl();
    const breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: title, item: `${siteUrl}${basePath}` },
        ],
    };

    return (
        <div className="min-h-dvh bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
            />
            <Header />

            <main className="mx-auto max-w-6xl px-4 py-6">
                <nav aria-label="Migas de pan" className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Link href="/" className="hover:text-foreground">Inicio</Link>
                    <span>/</span>
                    <span className="text-foreground">{title}</span>
                </nav>

                <section className="mb-6">
                    <h1 className="text-2xl font-semibold md:text-3xl">
                        {title}
                        {page > 1 ? <span className="text-muted-foreground"> · página {page}</span> : null}
                    </h1>
                    <p className="mt-2 max-w-prose text-sm text-muted-foreground">{description}</p>
                </section>

                {media.length === 0 ? (
                    <p className="mt-6 text-sm text-muted-foreground">
                        No se ha podido cargar el listado ahora mismo. Prueba de nuevo en unos minutos.
                    </p>
                ) : (
                    <section>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {media.map((anime: FilteredAnime) => (
                                <AnimeCard key={anime.slug ?? anime.title} anime={anime} />
                            ))}
                        </div>
                        <Pagination basePath={basePath} query={{}} data={results!.data} />
                    </section>
                )}

                {related?.length ? (
                    <section className="mt-10">
                        <h2 className="text-lg font-semibold">Explora también</h2>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {related.map((r) => (
                                <Link
                                    key={r.href}
                                    href={r.href}
                                    className="rounded-2xl border bg-card px-3 py-1.5 text-sm hover:bg-accent"
                                >
                                    {r.label}
                                </Link>
                            ))}
                        </div>
                    </section>
                ) : null}

                <Footer />
            </main>
        </div>
    );
}
