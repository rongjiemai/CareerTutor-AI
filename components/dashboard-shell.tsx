"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { createClient } from "@/lib/supabase/client";

const nav = [
  ["◫", "Dashboard", "/dashboard"], ["▤", "Resume", "/dashboard/resume"], ["◎", "Target Jobs", "/dashboard/target-jobs"],
  ["◇", "Career Analysis", "/dashboard/analysis"], ["↗", "Roadmap", "/dashboard/roadmap"], ["▶", "Teach Me", "/dashboard/teach"],
  ["✎", "Resume Coach", "/dashboard/coach"], ["◉", "Interview Prep", "/dashboard/interview"], ["⚙", "Settings", "/dashboard/settings"],
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return <div className="min-h-screen bg-[#f3f6fb] lg:grid lg:grid-cols-[264px_1fr]">
    <aside className="border-b border-white/10 bg-[#080c1a] text-white lg:fixed lg:inset-y-0 lg:w-[264px] lg:border-b-0 lg:border-r">
      <div className="flex h-[76px] items-center px-6"><Logo inverse /></div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
        {nav.map(([icon,label,href]) => {
          const active = path === href;
          return <Link key={href} href={href} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-extrabold transition ${active ? "border border-cyan-300/15 bg-gradient-to-r from-cyan-300/15 to-violet-500/10 text-white shadow-[0_8px_28px_rgba(34,211,238,.06)]" : "text-slate-500 hover:bg-white/[.05] hover:text-white"}`}><span className={`grid h-7 w-7 place-items-center rounded-lg text-xs ${active ? "bg-cyan-300/15 text-cyan-300" : "bg-white/[.05]"}`}>{icon}</span>{label}</Link>;
        })}
      </nav>
      <div className="mx-4 mt-7 hidden overflow-hidden rounded-[22px] border border-white/10 bg-white/[.06] p-5 lg:block">
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 font-black text-cyan-300">↗</span>
        <p className="mt-4 text-sm font-black">Keep your momentum</p>
        <p className="mt-2 text-xs leading-5 text-slate-500">Turn your highest-priority gap into visible proof this week.</p>
        <Link href="/dashboard/analysis" className="mt-4 inline-flex text-xs font-black text-cyan-300">Open analysis →</Link>
      </div>
    </aside>

    <div className="lg:col-start-2">
      <header className="flex h-[76px] items-center justify-between border-b border-[#dbe2ee] bg-white/75 px-5 backdrop-blur-xl sm:px-8">
        <div className="flex items-center gap-3"><p className="hidden text-sm font-bold text-[#64748b] sm:block">Career intelligence workspace</p><BetaNotice compact /></div>
        <div className="flex items-center gap-3"><LanguageSwitcher compact /><button type="button" onClick={signOut} className="text-xs font-extrabold text-[#64748b] hover:text-[#0a1020]">Sign out</button><span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#5865f2] to-[#22d3ee] text-sm font-black text-white shadow-[0_6px_18px_rgba(88,101,242,.2)]">AM</span></div>
      </header>
      <main className="p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  </div>;
}
