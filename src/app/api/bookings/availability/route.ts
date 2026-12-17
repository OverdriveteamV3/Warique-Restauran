import { NextResponse } from "next/server";
import { z } from "zod";
import { demoBusiness } from "@/config/business";
import { generateAvailableSlots } from "@/services/bookings/availability";
export async function POST(request: Request) { if (!demoBusiness.features.bookingEnabled) return NextResponse.json({ error: "Bookings unavailable" }, { status: 404 }); const parsed = z.object({ date: z.iso.date(), partySize: z.number().int().min(1).max(100) }).safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: "Invalid date" }, { status: 400 }); if (parsed.data.partySize > demoBusiness.booking.maximumPartySize) return NextResponse.json({ slots: [] }); return NextResponse.json({ slots: generateAvailableSlots(parsed.data.date), demo: demoBusiness.demo }); }
