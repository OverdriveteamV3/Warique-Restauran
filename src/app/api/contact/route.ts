import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { createAdminClient } from "@/lib/supabase/admin";
import { demoBusiness } from "@/config/business";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";
export async function POST(request: Request) { if (!await rateLimit(request, "contact", 5)) return tooManyRequests(); const parsed = contactSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: "Please check your details." }, { status: 400 }); const client = createAdminClient(); if (!client) return NextResponse.json({ demo: true }, { status: 202 }); const { error } = await client.from("contact_submissions").insert({ business_id: demoBusiness.id, ...parsed.data }); return error ? NextResponse.json({ error: "Unable to send message." }, { status: 500 }) : NextResponse.json({ received: true }); }
