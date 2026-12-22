"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { createClient } from "@/lib/supabase/client";

const nav = [
  ["⌂", "Home", "/dashboard"], ["▤", "Resume", "/dashboard/resume"], ["◎", "Jobs", "/dashboard/target-jobs"],
  ["◇", "Analysis", "/dashboard/analysis"], ["↗", "Roadmap", "/dashboard/roadmap"], ["▶", "Tutor", "/dashboard/teach"],
  ["✎", "Coach", "/dashboard/coach"], ["◉", "Interview", "/dashboard/interview"], ["⚙", "Settings", "/dashboard/settings"],
  ["$", "Plan", "/dashboard/billing"],
] as const;

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return <div className="career-studio min-h-screen lg:grid lg:grid-cols-[112px_1fr]">
    <aside className="career-dock border-b border-white/60 bg-white/72 backdrop-blur-2xl lg:fixed lg:inset-y-0 lg:z-30 lg:w-[112px] lg:border-b-0 lg:border-r">
      <div className="flex h-[78px] items-center justify-between px-4 lg:justify-center lg:px-0">
        <Logo compact />
        <div className="flex items-center gap-2 lg:hidden"><LanguageSwitcher compact /><button type="button" onClick={signOut} className="rounded-xl border border-[#c9d9e8] bg-white/80 px-3 py-2 text-xs font-extrabold text-[#44536a]">Sign out</button></div>
      </div>
      <nav aria-label="Dashboard navigation" className="flex gap-2 overflow-x-auto px-3 pb-3 lg:h-[calc(100vh-158px)] lg:flex-col lg:items-center lg:overflow-y-auto lg:overflow-x-hidden lg:px-2 lg:pb-4">
        {nav.map(([icon, label, href]) => {
          const active = path === href;
          return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`group flex min-w-[76px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-[20px] px-2 py-3 text-[11px] font-extrabold transition duration-300 lg:min-h-[67px] lg:w-[82px] ${active ? "bg-[#2aa8df] text-white shadow-[0_12px_28px_rgba(37,160,216,.3)]" : "text-[#40516a] hover:-translate-y-0.5 hover:bg-white/90 hover:text-[#1688bd] hover:shadow-[0_8px_22px_rgba(64,93,126,.12)]"}`}>
            <span aria-hidden className={`grid h-7 w-7 place-items-center text-xl leading-none transition ${active ? "text-white" : "text-[#344b66] group-hover:text-[#249fd5]"}`}>{icon}</span><span>{label}</span>
          </Link>;
        })}
      </nav>
      <div className="hidden h-20 place-items-center border-t border-[#d9e3eb] lg:grid"><button type="button" onClick={signOut} aria-label="Sign out" className="grid h-11 w-11 place-items-center rounded-2xl border border-[#cdd9e4] bg-white/80 text-sm font-black text-[#40516a] shadow-sm transition hover:border-[#2aa8df] hover:text-[#1688bd]">AM</button></div>
    </aside>

    <div className="min-w-0 lg:col-start-2">
      <header className="hidden h-[78px] items-center justify-between px-7 lg:flex xl:px-10">
        <div className="flex items-center gap-3"><p className="text-sm font-extrabold text-[#50627a]">CareerTutor workspace</p><BetaNotice compact /></div>
        <div className="flex items-center gap-3"><Link href="/pricing" className="rounded-full bg-[#2aa8df] px-4 py-2 text-xs font-black text-white shadow-[0_8px_22px_rgba(42,168,223,.24)] transition hover:-translate-y-0.5">Upgrade · $9/mo</Link><LanguageSwitcher /><button type="button" onClick={signOut} className="rounded-xl px-3 py-2 text-xs font-extrabold text-[#53657b] transition hover:bg-white/70 hover:text-[#1688bd]">Sign out</button><span className="status-dot" /></div>
      </header>
      <main className="p-4 sm:p-6 lg:px-7 lg:pb-8 lg:pt-0 xl:px-10">{children}</main>
    </div>
  </div>;
}
