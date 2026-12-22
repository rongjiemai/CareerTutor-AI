import { createServerSupabaseClient } from "@/lib/supabase/server";
import { billingPlans, getAppUrl, getPlanPriceId, getStripe, type BillingPlan } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return Response.json({ error: "Sign in before choosing a paid plan." }, { status: 401 });

  let input: { plan?: string };
  try { input = await request.json(); }
  catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  if (!input.plan || !(input.plan in billingPlans)) return Response.json({ error: "Unknown billing plan." }, { status: 400 });

  const plan = input.plan as BillingPlan;
  const stripe = getStripe();
  const priceId = getPlanPriceId(plan);
  if (!stripe || !priceId) return Response.json({ error: "Payments are not configured yet. Please try again after the beta billing launch." }, { status: 503 });

  const { data: billingCustomer } = await supabase.from("billing_customers").select("stripe_customer_id").eq("user_id", user.id).maybeSingle();
  const appUrl = getAppUrl(request);
  const metadata = { user_id: user.id, plan };

  const session = await stripe.checkout.sessions.create({
    mode: billingPlans[plan].mode,
    line_items: [{ price: priceId, quantity: 1 }],
    customer: billingCustomer?.stripe_customer_id || undefined,
    customer_email: billingCustomer?.stripe_customer_id ? undefined : user.email,
    client_reference_id: user.id,
    metadata,
    subscription_data: billingPlans[plan].mode === "subscription" ? { metadata } : undefined,
    allow_promotion_codes: true,
    success_url: `${appUrl}/dashboard/billing?checkout=success`,
    cancel_url: `${appUrl}/pricing?checkout=cancelled`,
  });

  if (!session.url) return Response.json({ error: "Stripe did not return a checkout URL." }, { status: 502 });
  return Response.json({ url: session.url });
}
