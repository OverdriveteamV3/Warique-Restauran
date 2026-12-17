import { NextResponse } from "next/server";
import { emailSchema } from "@/lib/validation/schemas";
import { createAdminClient } from "@/lib/supabase/admin";
import { demoBusiness } from "@/config/business";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";
export async function POST(request: Request) { if (!await rateLimit(request, "newsletter", 5)) return tooManyRequests(); const parsed = emailSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 }); const client = createAdminClient(); if (!client) return NextResponse.json({ demo: true }, { status: 202 }); const email = parsed.data.email.toLowerCase(); const { error } = await client.from("newsletter_subscribers").upsert({ business_id: demoBusiness.id, email }, { onConflict: "business_id,email", ignoreDuplicates: true }); return error ? NextResponse.json({ error: "Unable to subscribe." }, { status: 500 }) : NextResponse.json({ subscribed: true }); }
