// src/app/legal/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/Static/static-page";

export const metadata: Metadata = {
    title: "Aviso legal",
    description: "Aviso legal y condiciones de uso de AnimeFlick.",
    alternates: { canonical: "/legal" },
};

// TODO: completar los datos marcados con [ ] (obligatorios según la LSSI-CE, art. 10).
export default function LegalPage() {
    return (
        <StaticPage title="Aviso legal" updated="3 de diciembre de 2026">
            <h2>Titular del sitio</h2>
            <ul>
                <li>Nombre del sitio: AnimeFlick (animeflick.es)</li>
                <li>Titular: [nombre y apellidos o razón social]</li>
                <li>NIF: [NIF]</li>
                <li>Domicilio: [dirección]</li>
                <li>Correo electrónico: <a href="mailto:soporte@animeflick.es">soporte@animeflick.es</a> (también desde la página de <Link href="/soporte">soporte</Link>)</li>
            </ul>

            <h2>Objeto</h2>
            <p>
                AnimeFlick es un sitio para descubrir anime, consultar información sobre series y películas y
                llevar un registro personal de lo que ves, sigues y has terminado.
            </p>

            <h2>Condiciones de uso</h2>
            <p>
                Al usar AnimeFlick aceptas hacerlo de forma lícita y respetuosa. No está permitido publicar
                comentarios ofensivos, spam o contenido ilegal. Podemos eliminar comentarios o cuentas que
                incumplan estas normas.
            </p>

            <h2>Propiedad intelectual</h2>
            <p>
                Los nombres, imágenes y demás material de cada anime pertenecen a sus respectivos titulares.
                AnimeFlick no aloja archivos de vídeo en sus servidores.
            </p>
            <p>
                Si eres titular de derechos y crees que algún contenido accesible desde AnimeFlick vulnera
                tus derechos, escríbenos a <a href="mailto:soporte@animeflick.es">soporte@animeflick.es</a> indicando la URL
                concreta y acreditando la titularidad. Retiraremos el contenido en el menor plazo posible.
            </p>

            <h2>Responsabilidad</h2>
            <p>
                AnimeFlick no se hace responsable del contenido de sitios de terceros a los que se pueda
                acceder mediante enlaces, ni de interrupciones del servicio ajenas a su control.
            </p>

            <h2>Privacidad</h2>
            <p>
                El tratamiento de tus datos personales se explica en la <Link href="/privacy">política de privacidad</Link>.
            </p>
        </StaticPage>
    );
}
