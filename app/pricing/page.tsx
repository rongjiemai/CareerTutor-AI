import Link from "next/link";
import { Logo } from "@/components/logo";
import { CheckoutButton, FreePlanButton } from "@/components/pricing-actions";

const plans = [
  { name: "Free", price: "$0", cadence: "during public beta", description: "Explore the core career workflow before you upgrade.", features: ["1 resume and target job", "Basic career match preview", "Demo tutor experience"], action: <FreePlanButton /> },
  { name: "Career Report", price: "$5", cadence: "one-time", description: "A focused snapshot for one important application.", features: ["Full match score", "Evidence-based skill gaps", "Personalized action roadmap"], action: <CheckoutButton plan="career_report">Buy one report ↗</CheckoutButton> },
  { name: "Founding Pro", price: "$9", cadence: "per month", description: "Extended coaching for active job seekers at the beta price.", features: ["More career analyses", "AI Tutor and Resume Coach", "Interview practice", "Cancel anytime"], action: <CheckoutButton plan="founding_pro" featured>Become a founding member ↗</CheckoutButton>, featured: true },
];

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const params = await searchParams;
  return <main className="tech-page min-h-screen overflow-hidden text-white">
    <nav className="shell relative z-20 flex h-20 items-center justify-between border-b border-white/[.07]"><Link href="/"><Logo inverse /></Link><div className="flex items-center gap-4"><Link href="/login" className="text-sm font-bold text-slate-300 hover:text-white">Log in</Link><Link href="/signup" className="tech-button min-h-10 px-4 text-sm">Start free ↗</Link></div></nav>
    <section className="shell relative z-10 py-20 lg:py-28"><div className="hero-orb -left-72 -top-20 bg-[#5b5ff7]/20" /><div className="hero-orb -right-72 top-24 bg-[#16d9e3]/15" /><div className="relative mx-auto max-w-3xl text-center"><p className="tech-label text-cyan-300">Simple beta pricing</p><h1 className="mt-5 text-5xl font-black tracking-[-.055em] sm:text-6xl">Invest in the next<br /><span className="tech-gradient-text">version of your career.</span></h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">Start free. Upgrade only when you need a deeper report or ongoing coaching. Founding pricing stays intentionally simple during beta.</p></div>
      {params.checkout === "cancelled" && <p role="status" className="mx-auto mt-8 max-w-xl rounded-xl border border-amber-300/20 bg-amber-300/[.07] px-5 py-4 text-center text-sm text-amber-200">Checkout was cancelled. Nothing was charged.</p>}
      <div className="relative mt-14 grid gap-5 lg:grid-cols-3">{plans.map((plan) => <article key={plan.name} className={`tech-panel flex min-h-[440px] flex-col p-7 ${plan.featured ? "border-cyan-300/35 shadow-[0_24px_80px_rgba(34,211,238,.12)]" : ""}`}>{plan.featured && <span className="mb-5 w-fit rounded-full bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] text-cyan-300">Best beta value</span>}<h2 className="text-xl font-black">{plan.name}</h2><div className="mt-5 flex items-end gap-2"><strong className="text-5xl font-black tracking-tight">{plan.price}</strong><span className="pb-1 text-sm text-slate-500">{plan.cadence}</span></div><p className="mt-5 min-h-14 text-sm leading-6 text-slate-400">{plan.description}</p><ul className="my-7 space-y-3 text-sm text-slate-300">{plan.features.map((feature) => <li key={feature} className="flex gap-3"><span className="text-cyan-300">✓</span>{feature}</li>)}</ul><div className="mt-auto">{plan.action}</div></article>)}</div>
      <p className="mt-8 text-center text-xs text-slate-500">Secure checkout powered by Stripe. Prices are in USD. AI features are subject to fair-use limits during beta.</p>
    </section>
  </main>;
}
