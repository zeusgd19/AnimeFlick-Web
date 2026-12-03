// src/components/Static/static-page.tsx
// Plantilla común para páginas de texto (legal, privacidad, acerca de).
import Link from "next/link";
import Header from "@/components/Header/header";
import Footer from "@/components/Footer/footer";

export default function StaticPage({
    title,
    intro,
    updated,
    children,
}: {
    title: string;
    intro?: string;
    updated?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-dvh bg-background">
            <Header />
            <main className="mx-auto max-w-3xl px-4 py-10">
                <nav aria-label="Migas de pan" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Link href="/" className="hover:text-foreground">Inicio</Link>
                    <span>/</span>
                    <span className="text-foreground">{title}</span>
                </nav>

                <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
                {intro ? <p className="mt-3 text-muted-foreground">{intro}</p> : null}
                {updated ? <p className="mt-2 text-xs text-muted-foreground">Última actualización: {updated}</p> : null}

                <article className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_a]:font-medium [&_a]:text-foreground [&_a:hover]:underline">
                    {children}
                </article>

                <Footer />
            </main>
        </div>
    );
}
