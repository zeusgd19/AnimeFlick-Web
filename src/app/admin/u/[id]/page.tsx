// src/app/admin/u/[id]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header/header";
import AdminUserDetailView from "@/components/Admin/admin-user-detail";
import { getCurrentUser } from "@/lib/auth/session";
import { isAdminEmail } from "@/lib/auth/admin";
import { NO_INDEX } from "@/lib/seo/site";

export const metadata: Metadata = { title: "Admin · usuario", ...NO_INDEX };

export default async function AdminUserPage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getCurrentUser();
    if (!isAdminEmail(user?.email)) notFound();
    const { id } = await params;
    if (!/^[0-9a-fA-F-]{36}$/.test(id)) notFound();

    return (
        <div className="min-h-dvh bg-background">
            <Header />
            <main className="mx-auto max-w-6xl px-4 py-8">
                <nav className="mb-4 text-sm text-muted-foreground">
                    <Link href="/admin" className="hover:text-foreground">← Panel de administración</Link>
                </nav>
                <AdminUserDetailView id={id} />
            </main>
        </div>
    );
}
