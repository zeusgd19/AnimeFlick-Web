// src/app/admin/page.tsx
// Panel de administración. La página solo se muestra a emails admin (cookie de UI);
// los datos los sirve /api/admin/*, que el backend vuelve a autorizar con el token real.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header/header";
import AdminDashboard from "@/components/Admin/admin-dashboard";
import { getCurrentUser } from "@/lib/auth/session";
import { isAdminEmail } from "@/lib/auth/admin";
import { NO_INDEX } from "@/lib/seo/site";

export const metadata: Metadata = { title: "Admin", ...NO_INDEX };

export default async function AdminPage() {
    const user = await getCurrentUser();
    if (!isAdminEmail(user?.email)) notFound();

    return (
        <div className="min-h-dvh bg-background">
            <Header />
            <main className="mx-auto max-w-6xl px-4 py-8">
                <h1 className="mb-1 text-2xl font-semibold">Panel de administración</h1>
                <p className="mb-6 text-sm text-muted-foreground">
                    Usuarios de AnimeFlick y lo que hacen en la web: episodios vistos, listas, favoritos y comentarios.
                </p>
                <AdminDashboard />
            </main>
        </div>
    );
}
