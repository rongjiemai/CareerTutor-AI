import Link from "next/link";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <main className="grid min-h-screen bg-[#f3f6fb] lg:grid-cols-[1.05fr_.95fr]">
    <section className="relative flex flex-col overflow-hidden px-6 py-7 sm:px-12">
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#5865f2]/10 blur-3xl" />
      <div className="relative flex flex-wrap items-center justify-between gap-3"><Logo /><div className="flex items-center gap-2"><LanguageSwitcher compact /><BetaNotice compact /></div></div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-14">
        <p className="mb-4 text-xs font-black uppercase tracking-[.16em] text-[#5865f2]">Career intelligence access</p>
        <h1 className="text-4xl font-black tracking-[-.04em] sm:text-5xl">{title}</h1>
        <p className="mt-4 leading-7 text-[#64748b]">{subtitle}</p>
        {children}
      </div>
      <Link href="/" className="relative text-sm font-black text-[#64748b] hover:text-[#0a1020]">← Back to home</Link>
    </section>
    <section className="tech-page relative hidden overflow-hidden p-14 text-white lg:grid lg:place-items-center">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/15 blur-[90px]" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7657f6]/20 blur-3xl" />
      <div className="relative max-w-lg">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-xl font-black text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,.12)]">↗</span>
        <p className="mt-8 text-xs font-black uppercase tracking-[.18em] text-cyan-300">Clarity beats more content</p>
        <blockquote className="mt-5 text-4xl font-black leading-[1.08] tracking-[-.04em]">“I stopped collecting random courses and started building what the role actually asked for.”</blockquote>
        <div className="mt-9 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 font-black text-cyan-300">AK</span><div><p className="font-extrabold">Alex Kim</p><p className="text-sm text-slate-500">CS student · AI engineering track</p></div></div>
      </div>
    </section>
  </main>;
}
