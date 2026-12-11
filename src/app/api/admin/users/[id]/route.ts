// src/app/api/admin/users/[id]/route.ts
import { NextResponse } from "next/server";
import { proxyAdminGet } from "@/lib/auth/admin";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (!/^[0-9a-fA-F-]{36}$/.test(id)) {
        return NextResponse.json({ error: "BAD_USER_ID" }, { status: 400 });
    }
    return proxyAdminGet(`/admin/users/${id}`);
}
