// src/app/api/image/route.ts
// Proxy de portadas de TioAnime (bloquea el hotlinking por Referer).
// - Solo acepta imágenes de tioanime.com (antes aceptaba cualquier URL: proxy abierto).
// - Cachea la respuesta en el borde (Cache API) para no descargar la imagen en cada visita:
//   las respuestas de un Worker no se cachean solas aunque lleven Cache-Control.
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOSTS = new Set(["tioanime.com", "www.tioanime.com"]);
const ONE_YEAR = 60 * 60 * 24 * 365;

function getEdgeCache(): Cache | null {
    const c = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return c?.default ?? null;
}

export async function GET(req: NextRequest) {
    const urlParam = req.nextUrl.searchParams.get("url");
    if (!urlParam) return new NextResponse("Missing url parameter", { status: 400 });

    let target: URL;
    try {
        target = new URL(urlParam);
    } catch {
        return new NextResponse("Bad url", { status: 400 });
    }
    if (target.protocol !== "https:" || !ALLOWED_HOSTS.has(target.hostname)) {
        return new NextResponse("Host not allowed", { status: 403 });
    }

    const cache = getEdgeCache();
    const cacheKey = new Request(`https://edge-cache.animeflick.es/img/${encodeURIComponent(target.toString())}`);

    if (cache) {
        try {
            const hit = await cache.match(cacheKey);
            if (hit) return hit;
        } catch {
            // seguimos sin caché
        }
    }

    try {
        const upstream = await fetch(target.toString(), {
            headers: {
                Referer: "https://tioanime.com/",
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
                Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
            },
        });

        const contentType = upstream.headers.get("Content-Type") || "";
        if (!upstream.ok || !upstream.body || !contentType.startsWith("image/")) {
            return new NextResponse("Image fetch failed", { status: upstream.ok ? 415 : upstream.status });
        }

        const res = new Response(upstream.body, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                "Cache-Control": `public, max-age=${ONE_YEAR}, immutable`,
            },
        });

        if (cache) {
            try {
                await cache.put(cacheKey, res.clone());
            } catch {
                // no bloquea la respuesta
            }
        }
        return res;
    } catch {
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
