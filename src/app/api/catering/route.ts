import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { demoBusiness } from "@/config/business";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";
import { isCompleteUSPhone } from "@/lib/phone";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.email(),
  phone: z.string().trim().max(40).refine(isCompleteUSPhone, "Enter a valid 10-digit phone number"),
  eventType: z.string().max(100),
  eventDate: z.iso.date(),
  guestCount: z.coerce.number().int().min(5).max(1000),
  budget: z.coerce.number().min(0).max(10000000).default(0),
  location: z.string().min(2).max(300),
  details: z.string().max(2000).default(""),
  services: z.union([z.string(), z.array(z.string())]).default([]),
});
export async function POST(request:Request){if(!await rateLimit(request,"catering",5))return tooManyRequests();if(!demoBusiness.features.cateringEnabled)return NextResponse.json({error:"Unavailable"},{status:404});const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Please check your event details."},{status:400});const client=createAdminClient();if(!client)return NextResponse.json({demo:true},{status:202});const input=parsed.data;const {data,error}=await client.from("catering_inquiries").insert({business_id:demoBusiness.id,name:input.name,email:input.email,phone:input.phone,event_type:input.eventType,event_date:input.eventDate,event_location:input.location,guest_count:input.guestCount,budget_cents:Math.round(input.budget*100),requested_services:Array.isArray(input.services)?input.services:[input.services],details:input.details}).select("id").single();return error?NextResponse.json({error:"Unable to send inquiry."},{status:500}):NextResponse.json({received:true,id:data.id})}
