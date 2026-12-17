import "server-only";
import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { demoBusiness } from "@/config/business";
import { brandedEmail, emailTemplates } from "@/lib/email/templates";

export async function sendTransactional(template: keyof typeof emailTemplates, entityId: string, to: string) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return { skipped: true };
  const client = createAdminClient(); if (!client) return { skipped: true };
  const { error: claimError } = await client.from("notification_deliveries").insert({ business_id: demoBusiness.id, template, entity_id: entityId, recipient: to, status: "sending" });
  if (claimError?.code === "23505") return { duplicate: true };
  if (claimError) return { error: claimError.message };
  try {
    const [title, body, reference] = emailTemplates[template](entityId);
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({ from: process.env.EMAIL_FROM, to, subject: `${title} — ${demoBusiness.name}`, html: brandedEmail(title, body, reference), replyTo: demoBusiness.contact.email });
    if (error) throw new Error(error.message);
    await client.from("notification_deliveries").update({ status: "sent", provider_id: data?.id, sent_at: new Date().toISOString() }).eq("business_id", demoBusiness.id).eq("template", template).eq("entity_id", entityId);
    return { sent: true };
  } catch (error) { await client.from("notification_deliveries").update({ status: "failed", error: error instanceof Error ? error.message : "Failed" }).eq("business_id", demoBusiness.id).eq("template", template).eq("entity_id", entityId); return { error: "Delivery failed" }; }
}
