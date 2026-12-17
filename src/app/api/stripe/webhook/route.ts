import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createHash } from "node:crypto";

export async function POST(request: Request) {
  const stripe = getStripe(); const client = createAdminClient(); const secret = process.env.STRIPE_WEBHOOK_SECRET; const signature = request.headers.get("stripe-signature");
  if (!stripe || !client || !secret || !signature) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const body = await request.text(); let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(body, signature, secret); } catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }
  const { error: receiptError } = await client.from("webhook_events").insert({ provider: "stripe", provider_event_id: event.id, event_type: event.type, payload_hash: createHash("sha256").update(body).digest("hex") });
  if (receiptError?.code === "23505") return NextResponse.json({ received: true, duplicate: true });
  if (receiptError) return NextResponse.json({ error: "Receipt unavailable" }, { status: 500 });
  try {
    if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type)) {
      const session = event.data.object as Stripe.Checkout.Session; const orderId = session.metadata?.order_id;
      if (!orderId || session.payment_status !== "paid") throw new Error("Unpaid or missing order metadata");
      const { data: payment } = await client.from("payments").select("amount_cents,currency,business_id").eq("order_id", orderId).single();
      if (!payment || payment.amount_cents !== session.amount_total || payment.currency.toLowerCase() !== session.currency?.toLowerCase()) throw new Error("Payment reconciliation failed");
      await client.from("payments").update({ status: "paid", provider_payment_intent_id: String(session.payment_intent), updated_at: new Date().toISOString() }).eq("order_id", orderId);
      await client.from("orders").update({ payment_status: "paid", fulfillment_status: "confirmed", updated_at: new Date().toISOString() }).eq("id", orderId).eq("payment_status", "pending");
    }
    if (["checkout.session.async_payment_failed", "checkout.session.expired"].includes(event.type)) {
      const session = event.data.object as Stripe.Checkout.Session; await client.from("payments").update({ status: "failed" }).eq("order_id", session.metadata?.order_id).eq("status", "pending"); await client.from("orders").update({ payment_status: "failed" }).eq("id", session.metadata?.order_id).eq("payment_status", "pending");
    }
    if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge; const orderId = charge.metadata.order_id; const refunded = charge.amount_refunded; await client.from("orders").update({ payment_status: refunded >= charge.amount ? "refunded" : "partially_refunded" }).eq("id", orderId); await client.from("payments").update({ status: refunded >= charge.amount ? "refunded" : "partially_refunded" }).eq("order_id", orderId);
    }
    await client.from("webhook_events").update({ processed_at: new Date().toISOString() }).eq("provider", "stripe").eq("provider_event_id", event.id);
    return NextResponse.json({ received: true });
  } catch (error) { await client.from("webhook_events").update({ processing_error: error instanceof Error ? error.message : "Processing failed" }).eq("provider", "stripe").eq("provider_event_id", event.id); return NextResponse.json({ error: "Processing failed" }, { status: 500 }); }
}
