// src/app/anime/[slug]/page.tsx
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import Header from "@/components/Header/header";
import { fetchAnimeBySlug, fetchBannerFromAniListByTitle } from "@/lib/providers/anime";
import type { AnimeResponse, Episode, RelatedAnime } from "@/types/anime";
import Footer from "@/components/Footer/footer";
import AddToProgressMenu from "@/components/Me/add-to-progress-menu";
import AddToFavorite from "@/components/Me/add-to-favorite";
import FetchWatchedEpisodes from "@/components/Episode/FetchWatchedEpisodes";
import EpisodeList from "@/components/Episode/EpisodeList";
import { encodeSlug, animePath, resolveAnimeParam } from "@/lib/utils/slug";
import { getSiteUrl } from "@/lib/seo/site";
import { GENRES } from "@/lib/seo/catalog";
import type { Metadata } from "next";

function Badge({ children }: { children: React.ReactNode }) {
    return (
        <span className="inline-flex items-center rounded-full border bg-card/60 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur">
      {children}
    </span>
    );
}

function Stat({
                  label,
                  value,
              }: {
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border bg-card p-3">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-sm font-semibold">{value}</p>
        </div>
    );
}

function RelatedCard({ r }: { r: RelatedAnime }) {
    return (
        <Link
            href={animePath(r.slug)}
            className="group rounded-2xl border bg-card p-4 hover:bg-accent"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="line-clamp-1 text-sm font-semibold">{r.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{r.relation}</p>
                </div>
                <span className="text-muted-foreground group-hover:text-foreground">→</span>
            </div>
        </Link>
    );
}

// Deduplica las peticiones entre generateMetadata y la página.
const getAnime = cache(async (slug: string): Promise<AnimeResponse | null> => fetchAnimeBySlug(slug));
const getAniList = cache(async (title: string) => fetchBannerFromAniListByTitle(title));

const isMovie = (type: unknown) => /pel[ií]cula|movie/i.test(String(type ?? ""));

/** "Acción" → "accion" si existe como /genero/…; si no, null. */
function genreKey(label: string): string | null {
    const key = label
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");
    return GENRES[key] ? key : null;
}

function metaDescription(title: string, synopsis: string | undefined) {
    const base = (synopsis ?? "").replace(/\s+/g, " ").trim();
    const text = base || `Información, episodios y dónde ver ${title}.`;
    return text.length > 155 ? `${text.slice(0, 152).replace(/\s+\S*$/, "")}…` : text;
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const { slug: realSlug, legacy } = resolveAnimeParam(slug);
    // Para bots Next resuelve los metadatos antes de hacer streaming: así reciben un 308 real.
    if (legacy) permanentRedirect(animePath(realSlug));

    const res = await getAnime(realSlug);
    const anime = res?.data;
    if (!anime) return { title: "Anime no encontrado", robots: { index: false, follow: true } };

    const kind = isMovie(anime.type) ? "película anime" : "anime";
    const title = `${anime.title} (${kind}): sinopsis, episodios y dónde verlo`;
    const description = metaDescription(anime.title, anime.synopsis);
    const path = animePath(realSlug);

    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: isMovie(anime.type) ? "video.movie" : "video.tv_show",
            title: anime.title,
            description,
            url: path,
            images: anime.cover ? [{ url: anime.cover, alt: anime.title }] : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: anime.title,
            description,
            images: anime.cover ? [anime.cover] : undefined,
        },
    };
}

export default async function AnimeDetailPage({ params }: Props) {
    const { slug } = await params;
    const { slug: realSlug, legacy } = resolveAnimeParam(slug);
    // URLs antiguas en Base64 → URL legible (301)
    if (legacy) permanentRedirect(animePath(realSlug));

    const animeResponse: AnimeResponse | null = await getAnime(realSlug);
    if (!animeResponse || !animeResponse.data) {
        notFound();
    }
    const anime = animeResponse.data;

    // Banner por título real (mejor matching que por slug)
    const anilist = await getAniList(anime.title);
    const banner = anilist?.banner ?? anilist?.cover ?? anime.cover;

    const altTitles = (anime.alternative_titles ?? []).filter(Boolean);
    const genres = (anime.genres ?? []).filter(Boolean);
    const episodes = (anime.episodes ?? []).slice().sort((a, b) => a.number - b.number);
    const related = (anime.related ?? []).filter(Boolean);
    const streaming = anilist?.streaming ?? [];

    // Datos estructurados: TVSeries / Movie + migas de pan
    const siteUrl = await getSiteUrl();
    const pageUrl = `${siteUrl}${animePath(realSlug)}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": isMovie(anime.type) ? "Movie" : "TVSeries",
                "@id": `${pageUrl}#anime`,
                name: anime.title,
                alternateName: altTitles.length ? altTitles : undefined,
                description: anime.synopsis || undefined,
                image: anime.cover || undefined,
                url: pageUrl,
                genre: genres.length ? genres : undefined,
                inLanguage: "ja",
                numberOfEpisodes: !isMovie(anime.type) && episodes.length ? episodes.length : undefined,
                datePublished: anilist?.year ? String(anilist.year) : undefined,
                sameAs: anilist?.siteUrl ? [anilist.siteUrl] : undefined,
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
                    { "@type": "ListItem", position: 2, name: "Anime", item: `${siteUrl}/series` },
                    { "@type": "ListItem", position: 3, name: anime.title, item: pageUrl },
                ],
            },
        ],
    };

    return (
        <div className="min-h-dvh bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <Header />

            {/* HERO */}
            <section className="relative overflow-hidden border-b">
                {/* Banner background */}
                <div className="absolute inset-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={banner}
                        alt={anime.title}
                        className="h-full w-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background" />
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
                </div>

                <div className="relative mx-auto max-w-6xl px-4 py-8 md:py-10">
                    {/* Breadcrumb */}
                    <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <Link href="/" className="hover:text-foreground">Inicio</Link>
                        <span>/</span>
                        <Link href="/search" className="hover:text-foreground">Anime</Link>
                        <span>/</span>
                        <span className="text-foreground">{anime.title}</span>
                    </div>

                    {/* Header row */}
                    <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                        {/* Floating cover */}
                        <div className="w-[180px]">
                            <div className="relative">
                                <div className="absolute -inset-2 rounded-3xl bg-foreground/10 blur-xl" />
                                <div className="relative overflow-hidden rounded-3xl border bg-card shadow-sm">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={anime.cover}
                                        alt={anime.title}
                                        className="block w-full h-auto object-contain bg-black/5"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Title + chips */}
                        <div className="flex flex-col justify-center">
                            <div className="flex flex-wrap gap-2">
                                <Badge>{anime.type}</Badge>
                                <Badge>{anime.status}</Badge>
                                <Badge>⭐ {anime.rating}</Badge>
                                {anime.next_airing_episode ? <Badge>⏭ {anime.next_airing_episode}</Badge> : null}
                            </div>

                            <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                                {anime.title}
                            </h1>

                            {altTitles.length ? (
                                <p className="mt-2 text-sm text-muted-foreground">
                                    <span className="text-foreground/80 font-medium">Alternativos:</span>{" "}
                                    {altTitles.slice(0, 4).join(" · ")}
                                    {altTitles.length > 4 ? " · …" : ""}
                                </p>
                            ) : null}

                            {/* Primary actions */}
                            <div className="mt-5 flex flex-wrap gap-2">
                                <AddToProgressMenu
                                    anime={{
                                        anime_slug: realSlug,
                                        title: anime.title,
                                        cover: anime.cover,
                                        rating: anime.rating,
                                        type: String(anime.type),
                                    }}
                                    triggerClassName="rounded-2xl bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
                                />

                                <AddToFavorite anime={{
                                    anime_slug: realSlug,
                                    title: anime.title,
                                    cover: anime.cover,
                                    rating: anime.rating,
                                    type: String(anime.type),
                                }}
                                ></AddToFavorite>

                                <a
                                    href={anime.url}
                                    target="_blank"
                                    rel="nofollow noopener noreferrer"
                                    className="rounded-2xl border bg-card px-4 py-2 text-sm font-medium hover:bg-accent"
                                >
                                    Abrir fuente ↗
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTENT */}
            <main className="mx-auto max-w-6xl px-4 py-8">
                <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                    {/* LEFT: Overview + Episodes + Related */}
                    <div className="space-y-6">
                        {/* Overview card */}
                        <section className="rounded-3xl border bg-card p-6 shadow-sm">
                            <div className="flex items-end justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-semibold">Sinopsis</h2>
                                    <p className="text-sm text-muted-foreground">Información del anime</p>
                                </div>

                                <Link
                                    href={`/watch/${encodeSlug(episodes[0]?.slug ?? realSlug)}`}
                                    rel="nofollow"
                                    className="rounded-2xl border bg-card px-4 py-2 text-sm font-medium hover:bg-accent"
                                >
                                    Ver ahora →
                                </Link>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                {anime.synopsis}
                            </p>

                            {/* Genres */}
                            {genres.length ? (
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {genres.map((g) => (
                                        <Link
                                            key={g}
                                            href={genreKey(g) ? `/genero/${genreKey(g)}` : `/search?genre=${encodeURIComponent(g)}`}
                                            className="rounded-2xl border bg-card px-3 py-2 text-sm font-medium hover:bg-accent"
                                        >
                                            {g}
                                        </Link>
                                    ))}
                                </div>
                            ) : null}
                        </section>

                        {/* Fetch watched episodes */}
                        <FetchWatchedEpisodes slug={realSlug} />

                        {/* Episodes card with internal scroll */}
                        <EpisodeList episodes={episodes} />

                        {/* Related */}
                        {related.length ? (
                            <section className="rounded-3xl border bg-card p-6 shadow-sm">
                                <div>
                                    <h2 className="text-lg font-semibold">Relacionado</h2>
                                    <p className="text-sm text-muted-foreground">
                                        Secuelas, precuelas y similares
                                    </p>
                                </div>

                                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                    {related.map((r) => (
                                        <RelatedCard key={`${r.slug}-${r.relation}`} r={r} />
                                    ))}
                                </div>
                            </section>
                        ) : null}
                    </div>

                    {/* RIGHT: Sticky sidebar */}
                    <aside className="lg:sticky lg:top-20 h-fit space-y-6">
                        <section className="rounded-3xl border bg-card p-6 shadow-sm">
                            <h3 className="text-sm font-semibold">Detalles</h3>
                            <div className="mt-4 grid gap-3">
                                <Stat label="Tipo" value={anime.type} />
                                <Stat label="Estado" value={anime.status} />
                                <Stat label="Rating" value={`⭐ ${anime.rating}`} />
                                <Stat label="Episodios" value={episodes.length} />
                                {anime.next_airing_episode ? (
                                    <Stat label="Próximo episodio" value={anime.next_airing_episode} />
                                ) : null}
                            </div>
                        </section>

                        <section className="rounded-3xl border bg-card p-6 shadow-sm">
                            <h2 className="text-sm font-semibold">Dónde ver {anime.title} legalmente</h2>
                            {streaming.length ? (
                                <>
                                    <div className="mt-3 grid gap-2">
                                        {streaming.map((l) => (
                                            <a
                                                key={`${l.site}-${l.language ?? ""}`}
                                                href={l.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between rounded-2xl border bg-card px-4 py-2 text-sm font-medium hover:bg-accent"
                                            >
                                                <span>{l.site}</span>
                                                <span className="text-xs text-muted-foreground">
                                                    {l.language ? `${l.language} ` : ""}↗
                                                </span>
                                            </a>
                                        ))}
                                    </div>
                                    <p className="mt-3 text-xs text-muted-foreground">
                                        Plataformas oficiales según AniList. La disponibilidad puede variar según tu país.
                                    </p>
                                </>
                            ) : (
                                <p className="mt-3 text-sm text-muted-foreground">
                                    No tenemos plataformas oficiales registradas para este título.
                                </p>
                            )}
                        </section>

                        <section className="rounded-3xl border bg-card p-6 shadow-sm">
                            <h3 className="text-sm font-semibold">Acciones</h3>
                            <div className="mt-3 grid gap-2">
                                <AddToProgressMenu
                                    anime={{
                                        anime_slug: realSlug,
                                        title: anime.title,
                                        cover: anime.cover,
                                        rating: anime.rating,
                                        type: String(anime.type),
                                    }}
                                    triggerClassName="rounded-2xl bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
                                />
                                <Link
                                    href={`/watch/${encodeSlug(episodes[0]?.slug ?? realSlug)}`}
                                    rel="nofollow"
                                    className="rounded-2xl border bg-card px-4 py-2 text-center text-sm font-medium hover:bg-accent"
                                >
                                    Empezar desde el 1
                                </Link>
                            </div>
                        </section>
                    </aside>
                </div>

                {/* Footer */}
                <Footer></Footer>
            </main>
        </div>
    );
}

