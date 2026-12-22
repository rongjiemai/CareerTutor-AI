import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAppUrl, getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const stripe = getStripe();
  if (!stripe) return Response.json({ error: "Payments are not configured yet." }, { status: 503 });
  const { data: customer } = await supabase.from("billing_customers").select("stripe_customer_id").eq("user_id", user.id).maybeSingle();
  if (!customer) return Response.json({ error: "No billing account was found." }, { status: 404 });

  const session = await stripe.billingPortal.sessions.create({ customer: customer.stripe_customer_id, return_url: `${getAppUrl(request)}/dashboard/billing` });
  return Response.json({ url: session.url });
}
