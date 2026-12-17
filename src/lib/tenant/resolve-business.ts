import "server-only";
import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { demoBusiness } from "@/config/business";

export async function resolveBusiness() {
  const host = (await headers()).get("host")?.split(":")[0].toLowerCase();
  const client = createAdminClient();
  if (client && host && !["localhost", "127.0.0.1"].includes(host)) {
    const { data } = await client.from("businesses").select("*").eq("custom_domain", host).not("domain_verified_at", "is", null).eq("published", true).single();
    if (!data) return null;
  }
  return demoBusiness;
}
