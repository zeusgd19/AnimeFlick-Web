// src/app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/Static/static-page";

export const metadata: Metadata = {
    title: "Acerca de",
    description:
        "Qué es AnimeFlick: un sitio para descubrir anime, ver qué se está emitiendo y llevar tu propia lista de progreso.",
    alternates: { canonical: "/about" },
};

export default function AboutPage() {
    return (
        <StaticPage
            title="Acerca de AnimeFlick"
            intro="Un sitio hecho por fans del anime para descubrir series nuevas y no perder la cuenta de lo que estás viendo."
        >
            <h2>Qué puedes hacer</h2>
            <ul>
                <li>Ver los <Link href="/">últimos episodios y los animes en emisión</Link>.</li>
                <li><Link href="/search">Buscar anime</Link> por nombre, tipo, género o estado.</li>
                <li>Marcar episodios como vistos y organizar tus listas: siguiendo, en pausa, completados y favoritos.</li>
                <li>Comentar los episodios con otros usuarios.</li>
            </ul>

            <h2>Explora por género</h2>
            <p>
                <Link href="/search?genre=accion">Acción</Link>, <Link href="/search?genre=aventura">aventura</Link>,{" "}
                <Link href="/search?genre=comedia">comedia</Link>, <Link href="/search?genre=fantasia">fantasía</Link>,{" "}
                <Link href="/search?genre=romance">romance</Link>, <Link href="/search?genre=shounen">shounen</Link>,{" "}
                <Link href="/search?genre=seinen">seinen</Link> y muchos más.
            </p>

            <h2>Crea tu cuenta</h2>
            <p>
                Es gratis. <Link href="/register">Regístrate</Link> para guardar tu progreso y sincronizarlo
                entre dispositivos.
            </p>

            <h2>Contacto</h2>
            <p>
                ¿Sugerencias, errores o problemas con tu cuenta? Escríbenos desde <Link href="/soporte">soporte</Link>.
            </p>
        </StaticPage>
    );
}
