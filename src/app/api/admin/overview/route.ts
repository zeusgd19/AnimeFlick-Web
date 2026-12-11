// src/app/api/admin/overview/route.ts
import { proxyAdminGet } from "@/lib/auth/admin";

export const dynamic = "force-dynamic";

export function GET() {
    return proxyAdminGet("/admin/overview");
}
