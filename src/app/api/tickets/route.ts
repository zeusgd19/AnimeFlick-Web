// src/app/api/tickets/route.ts
// Envía los tickets de /soporte al correo del administrador con Cloudflare Email Service
// (binding SEND_EMAIL en wrangler.jsonc): sale de soporte@animeflick.es y solo puede llegar
// a la dirección verificada en Email Routing, así que es gratis y no sirve para enviar spam.
import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const FROM = { email: "soporte@animeflick.es", name: "AnimeFlick Soporte" };
const TO = "dariusgd19@gmail.com";

// Las mismas opciones que el <select> de TicketForm.
const CATEGORIES = new Set(["Error de Video", "Sugerencia de Anime", "Problema con mi Cuenta", "Otro"]);
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

type SendEmailBinding = {
    send(message: {
        from: string | { email: string; name?: string };
        to: string;
        subject: string;
        html?: string;
        text?: string;
        replyTo?: string | { email: string; name?: string };
    }): Promise<{ messageId: string }>;
};

function escapeHtml(s: string) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Petición no válida" }, { status: 400 });
    }

    const email = clean(body.email, 200);
    const category = clean(body.category, 40);
    const subject = clean(body.subject, 150).replace(/[\r\n]+/g, " ");
    const message = clean(body.message, 5000);

    if (!email || !message || !category) {
        return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
        return NextResponse.json({ error: "El correo no es válido" }, { status: 400 });
    }
    const safeCategory = CATEGORIES.has(category) ? category : "Otro";

    let binding: SendEmailBinding | undefined;
    try {
        binding = (getCloudflareContext().env as unknown as { SEND_EMAIL?: SendEmailBinding }).SEND_EMAIL;
    } catch {
        binding = undefined;
    }
    if (!binding) {
        console.error("SEND_EMAIL binding no disponible");
        return NextResponse.json({ error: "Error de configuración del servidor" }, { status: 500 });
    }

    const text = [
        "Nuevo ticket de soporte",
        `De: ${email}`,
        `Categoría: ${safeCategory}`,
        `Asunto: ${subject || "Sin asunto"}`,
        "",
        message,
    ].join("\n");

    const html = `
        <h2>Nuevo ticket de soporte</h2>
        <p><strong>De:</strong> ${escapeHtml(email)}</p>
        <p><strong>Categoría:</strong> ${escapeHtml(safeCategory)}</p>
        <p><strong>Asunto:</strong> ${escapeHtml(subject || "Sin asunto")}</p>
        <hr />
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    `;

    try {
        await binding.send({
            from: FROM,
            to: TO,
            replyTo: email,
            subject: `[Ticket: ${safeCategory}] ${subject || "Sin asunto"}`,
            html,
            text,
        });
    } catch (e) {
        const code = (e as { code?: string })?.code;
        console.error("Error enviando ticket:", code ?? e);
        return NextResponse.json({ error: "No se ha podido enviar el ticket" }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Ticket enviado correctamente" });
}
