"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";
import { createClient } from "@/lib/supabase/client";

const nav = [
  ["◫", "Dashboard", "/dashboard"], ["▤", "Resume", "/dashboard/resume"], ["◎", "Target Jobs", "/dashboard/target-jobs"], ["◇", "Career Analysis", "/dashboard/analysis"], ["↗", "Roadmap", "/dashboard/roadmap"], ["✦", "Teach Me", "/dashboard/teach"], ["✎", "Resume Coach", "/dashboard/coach"], ["◉", "Interview Prep", "/dashboard/interview"], ["⚙", "Settings", "/dashboard/settings"],
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  async function signOut() { const supabase = createClient(); if (supabase) await supabase.auth.signOut(); router.push("/login"); router.refresh(); }
  return <div className="min-h-screen bg-[#f7f8fc] lg:grid lg:grid-cols-[248px_1fr]"><aside className="border-b border-[#dfe5ee] bg-white lg:fixed lg:inset-y-0 lg:w-[248px] lg:border-b-0 lg:border-r"><div className="flex h-[72px] items-center px-6"><Logo /></div><nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">{nav.map(([icon,label,href])=>{const active=path===href; return <Link key={href} href={href} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold ${active ? "bg-[#eef0ff] text-[#4f6df5]" : "text-[#657087] hover:bg-[#f5f6f9] hover:text-[#14213d]"}`}><span className="w-5 text-center">{icon}</span>{label}</Link>})}</nav><div className="mx-4 mt-6 hidden rounded-2xl bg-[#172443] p-4 text-white lg:block"><p className="text-sm font-extrabold">AI career workspace</p><p className="mt-2 text-xs leading-5 text-[#b8c2d5]">Analyze your evidence, close priority gaps, and practice for the role.</p><Link href="/dashboard/analysis" className="mt-3 inline-flex text-xs font-black text-[#7ee2c2]">Open analysis →</Link></div></aside><div className="lg:col-start-2"><header className="flex h-[72px] items-center justify-between border-b border-[#dfe5ee] bg-white px-5 sm:px-8"><div className="flex items-center gap-3"><p className="hidden text-sm font-semibold text-[#68738a] sm:block">Your career workspace</p><BetaNotice compact /></div><div className="flex items-center gap-3"><button type="button" onClick={signOut} className="text-xs font-extrabold text-[#68738a] hover:text-[#14213d]">Sign out</button><span className="grid h-9 w-9 place-items-center rounded-full bg-[#dfe5ff] text-sm font-black text-[#4f6df5]">AM</span></div></header><main className="p-5 sm:p-8 lg:p-10">{children}</main></div></div>;
}
