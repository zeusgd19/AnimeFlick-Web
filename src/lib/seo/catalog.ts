// src/lib/seo/catalog.ts
// Géneros y tipos con URL limpia (/genero/accion, /peliculas…) para posicionar en
// búsquedas como "anime de acción" o "películas anime".
import type { RealAnimeType } from "@/types/anime";

export const GENRES: Record<string, string> = {
    accion: "Acción",
    "artes-marciales": "Artes marciales",
    aventura: "Aventura",
    carreras: "Carreras",
    "ciencia-ficcion": "Ciencia ficción",
    comedia: "Comedia",
    demencia: "Demencia",
    demonios: "Demonios",
    deportes: "Deportes",
    drama: "Drama",
    ecchi: "Ecchi",
    escolares: "Escolares",
    espacial: "Espacial",
    fantasia: "Fantasía",
    harem: "Harem",
    historico: "Histórico",
    infantil: "Infantil",
    josei: "Josei",
    juegos: "Juegos",
    magia: "Magia",
    mecha: "Mecha",
    militar: "Militar",
    misterio: "Misterio",
    musica: "Música",
    parodia: "Parodia",
    policia: "Policía",
    psicologico: "Psicológico",
    "recuentos-de-la-vida": "Recuentos de la vida",
    romance: "Romance",
    samurai: "Samurái",
    seinen: "Seinen",
    shoujo: "Shoujo",
    shounen: "Shounen",
    sobrenatural: "Sobrenatural",
    superpoderes: "Superpoderes",
    suspenso: "Suspenso",
    terror: "Terror",
    vampiros: "Vampiros",
    yaoi: "Yaoi",
    yuri: "Yuri",
};

export type CatalogType = {
    path: string; // ruta pública
    type: RealAnimeType;
    title: string; // H1
    description: string; // párrafo visible + meta description
};

export const TYPES: CatalogType[] = [
    {
        path: "/series",
        type: "tv",
        title: "Series de anime",
        description:
            "Catálogo de series de anime para TV, de las más recientes a los clásicos: shounen, seinen, romance, fantasía y todos los géneros, con su ficha y episodios.",
    },
    {
        path: "/peliculas",
        type: "movie",
        title: "Películas de anime",
        description:
            "Todas las películas de anime del catálogo de AnimeFlick, desde clásicos hasta los estrenos más recientes.",
    },
    {
        path: "/ovas",
        type: "ova",
        title: "OVAs de anime",
        description: "OVAs (Original Video Animation): episodios y miniseries de anime lanzados fuera de la emisión en TV.",
    },
    {
        path: "/especiales",
        type: "special",
        title: "Especiales de anime",
        description: "Episodios especiales de anime: capítulos extra, recopilatorios y especiales de tus series favoritas.",
    },
];

export function typeByKey(t: RealAnimeType) {
    return TYPES.find((x) => x.type === t);
}
