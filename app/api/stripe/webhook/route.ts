import type Stripe from "stripe";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe";

function isoFromUnix(value: number | null | undefined) {
  return value ? new Date(value * 1000).toISOString() : null;
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const admin = createAdminSupabaseClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !admin || !webhookSecret) return Response.json({ error: "Billing webhook is not configured." }, { status: 503 });

  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing Stripe signature." }, { status: 400 });

  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret); }
  catch { return Response.json({ error: "Invalid Stripe signature." }, { status: 400 }); }

  const { data: existingEvent } = await admin.from("stripe_events").select("id").eq("id", event.id).maybeSingle();
  if (existingEvent) return Response.json({ received: true, duplicate: true });

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const userId = session.metadata?.user_id || session.client_reference_id;
      const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
      if (userId && customerId) await admin.from("billing_customers").upsert({ user_id: userId, stripe_customer_id: customerId }, { onConflict: "user_id" });
      if (userId && session.mode === "payment") {
        await admin.from("purchases").upsert({
          user_id: userId,
          stripe_checkout_session_id: session.id,
          stripe_payment_intent_id: typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null,
          stripe_price_id: process.env.STRIPE_CAREER_REPORT_PRICE_ID || "unknown",
          status: session.payment_status,
          amount_total: session.amount_total,
          currency: session.currency,
        }, { onConflict: "stripe_checkout_session_id" });
      }
    }

    if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
      const subscription = event.data.object;
      const userId = subscription.metadata.user_id;
      const firstItem = subscription.items.data[0];
      if (userId) await admin.from("subscriptions").upsert({
        user_id: userId,
        stripe_subscription_id: subscription.id,
        stripe_price_id: firstItem?.price.id ?? "unknown",
        status: subscription.status,
        current_period_end: isoFromUnix(firstItem?.current_period_end),
        cancel_at_period_end: subscription.cancel_at_period_end,
      }, { onConflict: "user_id" });
    }

    await admin.from("stripe_events").insert({ id: event.id, event_type: event.type });
  } catch (error) {
    console.error("Stripe webhook processing failed", error);
    return Response.json({ error: "Webhook processing failed." }, { status: 500 });
  }

  return Response.json({ received: true });
}
