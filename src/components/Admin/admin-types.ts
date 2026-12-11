// src/components/Admin/admin-types.ts
export type AdminUserRow = {
    id: string;
    email: string | null;
    display_name: string | null;
    created_at: string | null;
    last_sign_in_at: string | null;
    confirmed: boolean;
    episodes: number;
    watching: number;
    completed: number;
    paused: number;
    favorites: number;
    comments: number;
    last_activity: string | null;
};

export type AdminAnimeStat = {
    slug: string;
    title: string;
    cover: string | null;
    viewers?: number;
    episodes?: number;
    count?: number;
};

export type AdminOverview = {
    totals: {
        users: number;
        confirmed_users: number;
        users_with_activity: number;
        active_7d: number;
        active_30d: number;
        episodes_watched: number;
        comments: number;
        list_watching: number;
        list_completed: number;
        list_paused: number;
        list_favorites: number;
    };
    episodes_per_day: { day: string; count: number }[];
    top_watched: AdminAnimeStat[];
    top_favorites: AdminAnimeStat[];
    users: AdminUserRow[];
};

export type AdminAnimeRef = { slug: string; title: string; cover: string | null; type?: string | null };

export type AdminUserDetail = {
    user: Pick<AdminUserRow, "id" | "email" | "display_name" | "created_at" | "last_sign_in_at" | "confirmed">;
    episodes_total: number;
    recent_episodes: { episode_slug: string; created_at: string; anime: AdminAnimeRef }[];
    animes_watched: (AdminAnimeRef & { episodes: number })[];
    lists: Record<"watching" | "completed" | "paused" | "favorites", (AdminAnimeRef & { created_at: string })[]>;
    comments: { id: string | number; episode_slug: string; content: string; created_at: string }[];
};

export function fmtDate(iso: string | null | undefined): string {
    if (!iso) return "—";
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
        ? "—"
        : d.toLocaleString("es-ES", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function timeAgo(iso: string | null | undefined): string {
    if (!iso) return "nunca";
    const diff = Date.now() - new Date(iso).getTime();
    if (Number.isNaN(diff)) return "—";
    const min = Math.round(diff / 60000);
    if (min < 1) return "ahora";
    if (min < 60) return `hace ${min} min`;
    const h = Math.round(min / 60);
    if (h < 24) return `hace ${h} h`;
    const d = Math.round(h / 24);
    if (d < 30) return `hace ${d} d`;
    const m = Math.round(d / 30);
    return m < 12 ? `hace ${m} mes${m > 1 ? "es" : ""}` : `hace ${Math.round(m / 12)} año(s)`;
}

export const ERROR_TEXT: Record<string, string> = {
    UNAUTHORIZED: "Tu sesión ha caducado. Vuelve a iniciar sesión.",
    FORBIDDEN: "Esta cuenta no tiene permisos de administración.",
    ADMIN_NOT_CONFIGURED: "Falta SUPABASE_SERVICE_KEY en el backend.",
    UPSTREAM_UNREACHABLE: "No se ha podido contactar con el backend (PythonAnywhere).",
};
