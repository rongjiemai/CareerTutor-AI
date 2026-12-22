"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { BillingPlan } from "@/lib/stripe";

export function FreePlanButton() {
  return <Link href="/signup" onClick={() => track("pricing_select", { plan: "free" })} className="flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[.06] px-5 font-extrabold text-white transition hover:bg-white/[.1]">Start free</Link>;
}

export function CheckoutButton({ plan, children, featured = false }: { plan: BillingPlan; children: React.ReactNode; featured?: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function checkout() {
    setState("loading"); setMessage("");
    track("pricing_select", { plan });
    try {
      const response = await fetch("/api/billing/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan }) });
      const payload = await response.json() as { url?: string; error?: string };
      if (response.status === 401) { router.push(`/signup?next=${encodeURIComponent("/pricing")}`); return; }
      if (!response.ok || !payload.url) throw new Error(payload.error || "Unable to open checkout.");
      window.location.assign(payload.url);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to open checkout.");
      setState("error");
    }
  }

  return <div><button type="button" disabled={state === "loading"} onClick={checkout} className={`flex min-h-12 w-full items-center justify-center rounded-xl px-5 font-extrabold transition disabled:cursor-wait disabled:opacity-70 ${featured ? "bg-gradient-to-r from-cyan-300 to-violet-400 text-[#07101c] shadow-[0_12px_35px_rgba(34,211,238,.2)] hover:-translate-y-0.5" : "border border-white/15 bg-white/[.06] text-white hover:bg-white/[.1]"}`}>{state === "loading" ? "Opening secure checkout…" : children}</button>{message && <p role="alert" className="mt-3 text-xs leading-5 text-amber-300">{message}</p>}</div>;
}

export function BillingPortalButton() {
  const [message, setMessage] = useState("");
  async function openPortal() {
    setMessage("");
    const response = await fetch("/api/billing/portal", { method: "POST" });
    const payload = await response.json() as { url?: string; error?: string };
    if (payload.url) window.location.assign(payload.url);
    else setMessage(payload.error || "Unable to open billing portal.");
  }
  return <div><button type="button" onClick={openPortal} className="rounded-full bg-[#2aa8df] px-6 py-3 text-sm font-black text-white shadow-[0_12px_28px_rgba(42,168,223,.25)]">Manage billing</button>{message && <p role="alert" className="mt-2 text-xs font-semibold text-[#a63c36]">{message}</p>}</div>;
}
