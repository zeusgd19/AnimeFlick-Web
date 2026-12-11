// src/app/privacy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/Static/static-page";

export const metadata: Metadata = {
    title: "Política de privacidad",
    description: "Qué datos recoge AnimeFlick, para qué los usa y cómo puedes ejercer tus derechos.",
    alternates: { canonical: "/privacy" },
};

// TODO: revisar que coincide con lo que guarda el backend y completar el responsable.
export default function PrivacyPage() {
    return (
        <StaticPage title="Política de privacidad" updated="3 de diciembre de 2026">
            <h2>Responsable</h2>
            <p>
                [Nombre del titular]. Contacto: <a href="mailto:soporte@animeflick.es">soporte@animeflick.es</a> o la página de <Link href="/soporte">soporte</Link>.
            </p>

            <h2>Qué datos recogemos</h2>
            <ul>
                <li>Datos de cuenta: correo electrónico, nombre de usuario y contraseña (guardada cifrada).</li>
                <li>Actividad: animes favoritos, episodios vistos, listas de progreso y comentarios que publicas.</li>
                <li>Tickets de soporte: el contenido que nos envías.</li>
            </ul>

            <h2>Para qué los usamos</h2>
            <ul>
                <li>Crear y mantener tu cuenta e iniciar sesión.</li>
                <li>Guardar tu progreso y tus listas para que puedas consultarlas desde cualquier dispositivo.</li>
                <li>Mostrar tus comentarios en los episodios.</li>
                <li>Responder a tus solicitudes de soporte.</li>
            </ul>
            <p>La base legal es la ejecución del servicio que solicitas al registrarte (art. 6.1.b RGPD).</p>

            <h2>Acceso de los administradores</h2>
            <p>
                Los administradores de AnimeFlick pueden consultar los datos de tu cuenta y tu actividad
                (registro, último inicio de sesión, episodios marcados, listas, favoritos y comentarios) para
                entender cómo se usa la web, mejorarla y moderar comentarios. Lo hacemos por interés legítimo
                (art. 6.1.f RGPD) y no compartimos esa información con terceros.
            </p>

            <h2>Cookies</h2>
            <p>
                Usamos únicamente cookies técnicas necesarias para mantener la sesión iniciada. No usamos
                cookies de publicidad ni de seguimiento de terceros.
            </p>

            <h2>Con quién se comparten</h2>
            <p>
                No vendemos ni cedemos tus datos. Se alojan en proveedores de infraestructura (Cloudflare y
                el servidor de la API de usuarios) que los tratan solo para prestar el servicio.
            </p>

            <h2>Cuánto tiempo los guardamos</h2>
            <p>Mientras tengas la cuenta activa. Si la eliminas, borramos tus datos.</p>

            <h2>Tus derechos</h2>
            <p>
                Puedes acceder, rectificar o eliminar tus datos, y oponerte a su tratamiento, escribiendo
                a <a href="mailto:soporte@animeflick.es">soporte@animeflick.es</a>. También puedes reclamar ante la Agencia
                Española de Protección de Datos (aepd.es).
            </p>
        </StaticPage>
    );
}
