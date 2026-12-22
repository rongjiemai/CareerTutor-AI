import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const [{ data: subscription }, { data: purchases }] = await Promise.all([
    supabase.from("subscriptions").select("status, stripe_price_id, current_period_end, cancel_at_period_end").eq("user_id", user.id).maybeSingle(),
    supabase.from("purchases").select("status, amount_total, currency, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
  ]);
  return Response.json({ subscription, purchases: purchases ?? [] });
}
