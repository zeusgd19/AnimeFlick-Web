"use client";
// src/components/Admin/admin-dashboard.tsx
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { animePath } from "@/lib/utils/slug";
import { ERROR_TEXT, fmtDate, timeAgo, type AdminOverview, type AdminUserRow } from "./admin-types";

type SortKey = "last_activity" | "episodes" | "created_at" | "favorites" | "comments";

function Card({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
    return (
        <div className="rounded-2xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
            {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
        </div>
    );
}

function EpisodesChart({ data, now }: { data: AdminOverview["episodes_per_day"]; now: number }) {
    // Rellena los 30 días aunque alguno no tenga actividad
    const days: { day: string; count: number }[] = [];
    const map = new Map(data.map((d) => [d.day, d.count]));
    for (let i = 29; i >= 0; i--) {
        const d = new Date(now - i * 86400000).toISOString().slice(0, 10);
        days.push({ day: d, count: map.get(d) ?? 0 });
    }
    const max = Math.max(1, ...days.map((d) => d.count));
    return (
        <div>
            <div className="flex h-32 items-end gap-1" role="img" aria-label="Episodios marcados como vistos por día, últimos 30 días">
                {days.map((d) => (
                    <div key={d.day} className="group relative flex-1">
                        <div
                            className="w-full rounded-t bg-foreground/70 group-hover:bg-foreground"
                            style={{ height: `${Math.max(2, (d.count / max) * 128)}px` }}
                        />
                        <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 text-[10px] text-background group-hover:block">
                            {d.day.slice(5)}: {d.count}
                        </span>
                    </div>
                ))}
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                <span>{days[0].day.slice(5)}</span>
                <span>hoy</span>
            </div>
        </div>
    );
}

function AnimeList({ title, items, metric }: { title: string; items: AdminOverview["top_watched"]; metric: (a: AdminOverview["top_watched"][number]) => string }) {
    return (
        <section className="rounded-3xl border bg-card p-5">
            <h2 className="text-sm font-semibold">{title}</h2>
            {items.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">Sin datos todavía.</p>
            ) : (
                <ol className="mt-3 space-y-2">
                    {items.map((a, i) => (
                        <li key={a.slug} className="flex items-center gap-3">
                            <span className="w-5 text-right text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                            {a.cover ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={a.cover} alt="" width={28} height={40} loading="lazy" className="h-10 w-7 rounded object-cover" />
                            ) : (
                                <div className="h-10 w-7 rounded bg-accent" />
                            )}
                            <Link href={animePath(a.slug)} className="min-w-0 flex-1 truncate text-sm hover:underline">
                                {a.title}
                            </Link>
                            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{metric(a)}</span>
                        </li>
                    ))}
                </ol>
            )}
        </section>
    );
}

export default function AdminDashboard() {
    const [data, setData] = useState<AdminOverview | null>(null);
    const [loadedAt, setLoadedAt] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [q, setQ] = useState("");
    const [sort, setSort] = useState<SortKey>("last_activity");
    const [onlyActive, setOnlyActive] = useState(false);

    useEffect(() => {
        let cancelled = false;
        fetch("/api/admin/overview", { credentials: "include", cache: "no-store" })
            .then(async (r) => {
                const json = await r.json().catch(() => ({}));
                if (cancelled) return;
                if (!r.ok) setError(ERROR_TEXT[json?.error] ?? `Error ${r.status}: ${json?.detail ?? json?.error ?? ""}`);
                else {
                    setLoadedAt(Date.now());
                    setData(json as AdminOverview);
                }
            })
            .catch(() => !cancelled && setError("No se ha podido cargar el panel."));
        return () => {
            cancelled = true;
        };
    }, []);

    const users = useMemo(() => {
        if (!data) return [];
        const term = q.trim().toLowerCase();
        const list = data.users.filter(
            (u) =>
                (!onlyActive || u.last_activity) &&
                (!term ||
                    (u.email ?? "").toLowerCase().includes(term) ||
                    (u.display_name ?? "").toLowerCase().includes(term))
        );
        const val = (u: AdminUserRow) =>
            sort === "last_activity" || sort === "created_at" ? (u[sort] ?? "") : u[sort];
        return [...list].sort((a, b) => (val(a) < val(b) ? 1 : val(a) > val(b) ? -1 : 0));
    }, [data, q, sort, onlyActive]);

    if (error) {
        return <p className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">{error}</p>;
    }
    if (!data) {
        return <p className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">Cargando datos de usuarios…</p>;
    }

    const t = data.totals;
    const inactive = t.users - t.users_with_activity;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <Card label="Usuarios registrados" value={t.users} hint={`${t.confirmed_users} con email confirmado`} />
                <Card label="Activos 7 días" value={t.active_7d} hint={`${t.active_30d} en 30 días`} />
                <Card label="Nunca han usado nada" value={inactive} hint="Sin vistos, listas ni comentarios" />
                <Card label="Episodios marcados" value={t.episodes_watched.toLocaleString("es-ES")} hint={`${t.comments} comentarios`} />
                <Card label="Siguiendo" value={t.list_watching} />
                <Card label="Completados" value={t.list_completed} />
                <Card label="En pausa" value={t.list_paused} />
                <Card label="Favoritos" value={t.list_favorites} />
            </div>

            <section className="rounded-3xl border bg-card p-5">
                <h2 className="text-sm font-semibold">Episodios marcados como vistos (últimos 30 días)</h2>
                <div className="mt-4">
                    <EpisodesChart data={data.episodes_per_day} now={loadedAt} />
                </div>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                <AnimeList
                    title="Lo más visto (por número de usuarios)"
                    items={data.top_watched}
                    metric={(a) => `${a.viewers} usuarios · ${a.episodes} eps`}
                />
                <AnimeList title="Más añadidos a favoritos" items={data.top_favorites} metric={(a) => `${a.count}`} />
            </div>

            <section className="rounded-3xl border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold">Usuarios ({users.length})</h2>
                    <div className="flex flex-wrap items-center gap-2">
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Buscar por email o usuario"
                            className="w-56 rounded-xl border bg-background px-3 py-1.5 text-sm"
                        />
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value as SortKey)}
                            className="rounded-xl border bg-background px-3 py-1.5 text-sm"
                            aria-label="Ordenar por"
                        >
                            <option value="last_activity">Última actividad</option>
                            <option value="episodes">Episodios vistos</option>
                            <option value="favorites">Favoritos</option>
                            <option value="comments">Comentarios</option>
                            <option value="created_at">Fecha de registro</option>
                        </select>
                        <label className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <input type="checkbox" checked={onlyActive} onChange={(e) => setOnlyActive(e.target.checked)} />
                            Solo con actividad
                        </label>
                    </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[760px] text-sm">
                        <thead className="text-left text-xs text-muted-foreground">
                            <tr className="border-b">
                                <th className="py-2 pr-3 font-medium">Usuario</th>
                                <th className="py-2 pr-3 font-medium">Registro</th>
                                <th className="py-2 pr-3 font-medium">Último login</th>
                                <th className="py-2 pr-3 font-medium">Última actividad</th>
                                <th className="py-2 pr-3 text-right font-medium">Eps</th>
                                <th className="py-2 pr-3 text-right font-medium">Sig.</th>
                                <th className="py-2 pr-3 text-right font-medium">Comp.</th>
                                <th className="py-2 pr-3 text-right font-medium">Fav.</th>
                                <th className="py-2 text-right font-medium">Com.</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u.id} className="border-b last:border-0 hover:bg-accent/50">
                                    <td className="py-2 pr-3">
                                        <Link href={`/admin/u/${u.id}`} className="font-medium hover:underline">
                                            {u.display_name || "(sin nombre)"}
                                        </Link>
                                        <div className="text-xs text-muted-foreground">
                                            {u.email}
                                            {!u.confirmed ? " · sin confirmar" : ""}
                                        </div>
                                    </td>
                                    <td className="py-2 pr-3 text-xs text-muted-foreground">{fmtDate(u.created_at)}</td>
                                    <td className="py-2 pr-3 text-xs text-muted-foreground">{timeAgo(u.last_sign_in_at)}</td>
                                    <td className="py-2 pr-3 text-xs">{timeAgo(u.last_activity)}</td>
                                    <td className="py-2 pr-3 text-right tabular-nums">{u.episodes}</td>
                                    <td className="py-2 pr-3 text-right tabular-nums">{u.watching}</td>
                                    <td className="py-2 pr-3 text-right tabular-nums">{u.completed}</td>
                                    <td className="py-2 pr-3 text-right tabular-nums">{u.favorites}</td>
                                    <td className="py-2 text-right tabular-nums">{u.comments}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
