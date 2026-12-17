import "server-only";
import { createServerSupabase } from "@/lib/supabase/server";
import { demoBusiness } from "@/config/business";
import { hasDemoAdminSession } from "@/lib/permissions/demo-admin";

export async function requireAdmin(allowed: string[] = ["business_owner", "business_admin", "staff", "platform_admin"]) {
  const client = await createServerSupabase();
  if (!client) {
    if (!(await hasDemoAdminSession())) return null;
    return { client: null, demo: true, role: "business_owner", localCatalog: true as const };
  }
  const { data: { user } } = await client.auth.getUser();
  if (!user) return null;
  const { data: membership } = await client.from("business_members").select("role").eq("business_id", demoBusiness.id).eq("user_id", user.id).in("role", allowed).maybeSingle();
  if (!membership) return null;
  return { client, user, membership, demo: false, role: membership.role };
}
