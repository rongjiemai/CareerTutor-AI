import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { BillingPortalButton } from "@/components/pricing-actions";

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const params = await searchParams;
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const { data: subscription } = user && supabase ? await supabase.from("subscriptions").select("status, current_period_end, cancel_at_period_end").eq("user_id", user.id).maybeSingle() : { data: null };
  const active = subscription && ["active", "trialing"].includes(subscription.status);

  return <div className="mx-auto max-w-[1050px] pb-10"><div><p className="text-sm font-black uppercase tracking-[.14em] text-[#1688bd]">Plan & billing</p><h1 className="mt-2 text-4xl font-black tracking-[-.04em] text-[#0b1830]">Your CareerTutor plan</h1><p className="mt-3 text-[#5f7188]">See your access and manage payments securely through Stripe.</p></div>
    {params.checkout === "success" && <div role="status" className="mt-7 rounded-[20px] border border-[#b7ead8] bg-[#eaf8f4] p-5 font-bold text-[#167e61]">Payment received. Your plan may take a few seconds to update while Stripe confirms it.</div>}
    <section className="career-glass mt-8 grid gap-6 rounded-[30px] p-7 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center"><div><span className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] ${active ? "bg-[#e3f8f2] text-[#167e61]" : "bg-[#edf3f7] text-[#607188]"}`}>{active ? subscription.status : "Free beta"}</span><h2 className="mt-5 text-3xl font-black text-[#142137]">{active ? "Founding Pro" : "Free plan"}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#607188]">{active ? `Your subscription ${subscription.cancel_at_period_end ? "will end" : "renews"}${subscription.current_period_end ? ` on ${new Date(subscription.current_period_end).toLocaleDateString("en-US", { dateStyle: "medium" })}` : ""}.` : "Use the core workflow for free, or unlock extended career coaching when you are ready."}</p></div><div className="flex flex-col gap-3">{active ? <BillingPortalButton /> : <Link href="/pricing" className="rounded-full bg-[#2aa8df] px-6 py-3 text-center text-sm font-black text-white shadow-[0_12px_28px_rgba(42,168,223,.25)]">Compare plans</Link>}</div></section>
    <section className="career-glass mt-6 rounded-[26px] p-6 sm:p-8"><h2 className="text-xl font-extrabold text-[#142137]">Secure and transparent</h2><div className="mt-5 grid gap-4 sm:grid-cols-3">{[["↗","Stripe checkout","Payment details stay with Stripe."],["◎","Cancel anytime","Manage renewal in the billing portal."],["◇","Beta pricing","Founding members receive the launch rate."]].map(([icon,title,body]) => <div key={title} className="rounded-[20px] border border-white bg-white/45 p-5"><span className="text-xl text-[#1688bd]">{icon}</span><h3 className="mt-3 text-sm font-black">{title}</h3><p className="mt-2 text-xs leading-5 text-[#718096]">{body}</p></div>)}</div></section>
  </div>;
}
