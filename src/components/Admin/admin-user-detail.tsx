"use client";
// src/components/Admin/admin-user-detail.tsx
import Link from "next/link";
import { useEffect, useState } from "react";
import { animePath } from "@/lib/utils/slug";
import { ERROR_TEXT, fmtDate, timeAgo, type AdminAnimeRef, type AdminUserDetail } from "./admin-types";

const LIST_LABELS: Record<keyof AdminUserDetail["lists"], string> = {
    watching: "Siguiendo",
    completed: "Completados",
    paused: "En pausa",
    favorites: "Favoritos",
};

function AnimeChip({ a, extra }: { a: AdminAnimeRef; extra?: string }) {
    return (
        <Link href={animePath(a.slug)} className="flex items-center gap-2 rounded-xl border bg-background p-2 hover:bg-accent">
            {a.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.cover} alt="" width={28} height={40} loading="lazy" className="h-10 w-7 rounded object-cover" />
            ) : (
                <div className="h-10 w-7 rounded bg-accent" />
            )}
            <span className="min-w-0 flex-1">
                <span className="line-clamp-1 text-sm">{a.title}</span>
                {extra ? <span className="text-xs text-muted-foreground">{extra}</span> : null}
            </span>
        </Link>
    );
}

export default function AdminUserDetailView({ id }: { id: string }) {
    const [data, setData] = useState<AdminUserDetail | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [tab, setTab] = useState<keyof AdminUserDetail["lists"]>("watching");

    useEffect(() => {
        let cancelled = false;
        fetch(`/api/admin/users/${id}`, { credentials: "include", cache: "no-store" })
            .then(async (r) => {
                const json = await r.json().catch(() => ({}));
                if (cancelled) return;
                if (r.status === 404) setError("Este usuario no existe.");
                else if (!r.ok) setError(ERROR_TEXT[json?.error] ?? `Error ${r.status}`);
                else setData(json as AdminUserDetail);
            })
            .catch(() => !cancelled && setError("No se ha podido cargar el usuario."));
        return () => {
            cancelled = true;
        };
    }, [id]);

    if (error) return <p className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">{error}</p>;
    if (!data) return <p className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">Cargando usuario…</p>;

    const u = data.user;
    const lastEp = data.recent_episodes[0];

    return (
        <div className="space-y-6">
            <section className="rounded-3xl border bg-card p-5">
                <h1 className="text-2xl font-semibold">{u.display_name || "(sin nombre)"}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    {u.email} · {u.confirmed ? "email confirmado" : "sin confirmar"}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
                    <div>
                        <p className="text-xs text-muted-foreground">Registro</p>
                        <p>{fmtDate(u.created_at)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Último login</p>
                        <p>{fmtDate(u.last_sign_in_at)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Episodios vistos</p>
                        <p>{data.episodes_total}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Último episodio</p>
                        <p>{lastEp ? `${lastEp.anime.title} · ${timeAgo(lastEp.created_at)}` : "—"}</p>
                    </div>
                </div>
            </section>

            <section className="rounded-3xl border bg-card p-5">
                <h2 className="text-sm font-semibold">Animes que ha visto ({data.animes_watched.length})</h2>
                {data.animes_watched.length === 0 ? (
                    <p className="mt-3 text-sm text-muted-foreground">No ha marcado ningún episodio.</p>
                ) : (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {data.animes_watched.map((a) => (
                            <AnimeChip key={a.slug} a={a} extra={`${a.episodes} episodio${a.episodes === 1 ? "" : "s"}`} />
                        ))}
                    </div>
                )}
            </section>

            <section className="rounded-3xl border bg-card p-5">
                <div className="flex flex-wrap gap-2">
                    {(Object.keys(LIST_LABELS) as (keyof AdminUserDetail["lists"])[]).map((k) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setTab(k)}
                            className={`rounded-xl border px-3 py-1.5 text-sm ${tab === k ? "bg-foreground text-background" : "bg-card hover:bg-accent"}`}
                        >
                            {LIST_LABELS[k]} ({data.lists[k].length})
                        </button>
                    ))}
                </div>
                {data.lists[tab].length === 0 ? (
                    <p className="mt-3 text-sm text-muted-foreground">Lista vacía.</p>
                ) : (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {data.lists[tab].map((a) => (
                            <AnimeChip key={a.slug} a={a} extra={`añadido ${timeAgo(a.created_at)}`} />
                        ))}
                    </div>
                )}
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className="rounded-3xl border bg-card p-5">
                    <h2 className="text-sm font-semibold">Últimos episodios marcados</h2>
                    {data.recent_episodes.length === 0 ? (
                        <p className="mt-3 text-sm text-muted-foreground">Ninguno.</p>
                    ) : (
                        <ul className="mt-3 max-h-96 space-y-1 overflow-y-auto pr-2 text-sm">
                            {data.recent_episodes.map((e) => (
                                <li key={`${e.episode_slug}-${e.created_at}`} className="flex justify-between gap-3">
                                    <span className="truncate">
                                        {e.anime.title}{" "}
                                        <span className="text-muted-foreground">· ep. {e.episode_slug.match(/-(\d+)$/)?.[1] ?? "?"}</span>
                                    </span>
                                    <span className="shrink-0 text-xs text-muted-foreground">{fmtDate(e.created_at)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="rounded-3xl border bg-card p-5">
                    <h2 className="text-sm font-semibold">Comentarios ({data.comments.length})</h2>
                    {data.comments.length === 0 ? (
                        <p className="mt-3 text-sm text-muted-foreground">No ha comentado.</p>
                    ) : (
                        <ul className="mt-3 max-h-96 space-y-3 overflow-y-auto pr-2 text-sm">
                            {data.comments.map((c) => (
                                <li key={c.id}>
                                    <p className="text-xs text-muted-foreground">
                                        {c.episode_slug} · {fmtDate(c.created_at)}
                                    </p>
                                    <p className="whitespace-pre-wrap break-words">{c.content}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
}
