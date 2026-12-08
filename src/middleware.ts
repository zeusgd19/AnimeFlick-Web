// src/middleware.ts
// 301 real desde las fichas antiguas en Base64 (/anime/ZGVtb25z…) a la URL legible.
// Hacerlo en la página no sirve: el loading.tsx raíz hace streaming y la redirección
// acaba siendo un 200 con <meta refresh>, que Google trata como duplicado sin canonical.
import { NextResponse, type NextRequest } from "next/server";
import { animePath, resolveAnimeParam } from "@/lib/utils/slug";

export function middleware(req: NextRequest) {
    const match = req.nextUrl.pathname.match(/^\/anime\/([^/]+)\/?$/);
    if (!match) return NextResponse.next();

    const { slug, legacy } = resolveAnimeParam(match[1]);
    if (!legacy) return NextResponse.next();

    const url = req.nextUrl.clone();
    url.pathname = animePath(slug);
    return NextResponse.redirect(url, 301);
}

export const config = {
    matcher: ["/anime/:slug"],
};
