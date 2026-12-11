// src/lib/auth/admin.ts
// Utilidades del panel de administración.
//
// OJO: `isAdminEmail` sobre la cookie af_user solo sirve para la UI (mostrar u ocultar
// el panel). La cookie no está firmada, así que la autorización real la hace el backend
// Flask (/admin/*): valida el access token con Supabase y comprueba el email.
import "server-only";
import { NextResponse } from "next/server";
import { ensureFreshAccessToken } from "@/lib/auth/ensure-access";

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "dariusgd19@gmail.com")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

export function isAdminEmail(email: string | null | undefined): boolean {
    return !!email && ADMIN_EMAILS.includes(email.toLowerCase());
}

function copySetCookies(from: Response | null, to: NextResponse) {
    if (!from) return;
    const list = (from.headers as Headers & { getSetCookie?: () => string[] }).getSetCookie?.();
    if (Array.isArray(list) && list.length) {
        for (const c of list) to.headers.append("set-cookie", c);
        return;
    }
    const sc = from.headers.get("set-cookie");
    if (sc) to.headers.append("set-cookie", sc);
}

/** Reenvía una petición GET de admin al backend con el token del usuario. */
export async function proxyAdminGet(path: string): Promise<NextResponse> {
    const ensured = await ensureFreshAccessToken();
    if (!ensured.access) {
        return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
    }

    const base = process.env.EXTERNAL_USER_API_BASE!;
    let upstream: Response;
    try {
        upstream = await fetch(`${base}${path}`, {
            headers: { Authorization: `Bearer ${ensured.access}`, Accept: "application/json" },
            cache: "no-store",
        });
    } catch {
        // 500 y no 502/504: Cloudflare sustituye esas respuestas por su página genérica y se pierde el detalle.
        return NextResponse.json({ error: "UPSTREAM_UNREACHABLE" }, { status: 500 });
    }

    const body = await upstream.text();
    const res = new NextResponse(body, {
        status: upstream.status >= 502 && upstream.status <= 504 ? 500 : upstream.status,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
    copySetCookies(ensured.response, res);
    return res;
}
