// src/lib/cache/edge-cache.ts
// Caché de datos en el borde de Cloudflare (Cache API, caches.default).
//
// Por qué: OpenNext no tiene incrementalCache configurado, así que los `revalidate`
// de fetch no cachean nada y cada visita volvía a pedir y a parsear (cheerio) los
// datos de los proveedores. Esto guarda el resultado ya procesado por centro de datos.
// En `next dev` (Node) caches.default no existe y simplemente se ejecuta la función.
import "server-only";

const KEY_PREFIX = "https://edge-cache.animeflick.es/v1/";

function getEdgeCache(): Cache | null {
    const c = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return c?.default ?? null;
}

/**
 * Devuelve el valor cacheado para `key` o ejecuta `fn` y lo guarda `ttlSeconds`.
 * No se cachean null/undefined ni listas vacías (suelen ser fallos de los proveedores).
 */
export async function edgeCached<T>(key: string, ttlSeconds: number, fn: () => Promise<T>): Promise<T> {
    const cache = getEdgeCache();
    if (!cache) return fn();

    const req = new Request(KEY_PREFIX + encodeURIComponent(key));
    try {
        const hit = await cache.match(req);
        if (hit) return (await hit.json()) as T;
    } catch {
        // caché no disponible: seguimos sin ella
    }

    const value = await fn();
    if (!isCacheable(value)) return value;

    try {
        await cache.put(
            req,
            new Response(JSON.stringify(value), {
                headers: {
                    "Content-Type": "application/json",
                    "Cache-Control": `public, max-age=${ttlSeconds}`,
                },
            })
        );
    } catch {
        // si falla el guardado no rompemos la respuesta
    }
    return value;
}

function isCacheable(v: unknown): boolean {
    if (v == null) return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") {
        const data = (v as { data?: unknown }).data;
        if (Array.isArray(data)) return data.length > 0;
        if (data && typeof data === "object" && Array.isArray((data as { media?: unknown }).media)) {
            return ((data as { media: unknown[] }).media).length > 0;
        }
    }
    return true;
}
