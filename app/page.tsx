"use client";

import Link from "next/link";
import { BetaNotice } from "@/components/beta-notice";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";

const features = [
  { code: "01", icon: "⌁", title: "Resume intelligence", description: "Transform experience and projects into a structured map of your strongest career signals.", span: "lg:col-span-2", href: "/dashboard/resume" },
  { code: "02", icon: "◎", title: "Gap radar", description: "Pinpoint the skills and proof your target role expects.", span: "", href: "/dashboard/analysis" },
  { code: "03", icon: "↗", title: "Adaptive roadmap", description: "Get a focused plan that recalibrates around your goals, time, and progress.", span: "", href: "/dashboard/roadmap" },
  { code: "04", icon: "▶", title: "Video AI Tutor", description: "Turn any missing skill into a guided lesson, example, and practice loop.", span: "lg:col-span-2", href: "/dashboard/teach" },
];

export default function Home() {
  const { t } = useLanguage();
  const steps = [["01", t("step1"), t("step1Body")], ["02", t("step2"), t("step2Body")], ["03", t("step3"), t("step3Body")]];
  return <main className="tech-page min-h-screen overflow-hidden text-white">
    <BetaNotice />
    <nav className="shell relative z-30 flex h-20 items-center justify-between border-b border-white/[.07]">
      <Logo inverse />
      <div className="hidden items-center gap-8 text-sm font-semibold text-slate-400 md:flex">
        <a href="#how" className="transition hover:text-white">{t("how")}</a>
        <a href="#features" className="transition hover:text-white">{t("workspace")}</a>
        <a href="#mission" className="transition hover:text-white">{t("why")}</a>
        <Link href="/pricing" className="transition hover:text-white">Pricing</Link>
      </div>
      <div className="flex items-center gap-2"><div className="hidden sm:block"><LanguageSwitcher dark compact /></div><Link className="hidden text-sm font-bold text-slate-300 transition hover:text-white lg:block" href="/login">{t("login")}</Link><Link className="tech-button min-h-10 px-4 text-sm" href="/pricing"><span className="sm:hidden">Subscribe</span><span className="hidden sm:inline">Subscribe · $9/mo</span> <span>→</span></Link></div>
    </nav>

    <section className="shell relative z-10 grid min-h-[720px] items-center gap-16 py-20 lg:grid-cols-[1.03fr_.97fr] lg:py-24">
      <div className="hero-orb -left-72 -top-40 bg-[#5b5ff7]/25" />
      <div className="hero-orb -right-64 top-10 bg-[#16d9e3]/15" />
      <div className="relative">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.06] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.18em] text-cyan-300"><span className="status-dot" /> {t("online")}</div>
        <h1 className="display max-w-3xl text-5xl font-black leading-[.96] tracking-[-.06em] sm:text-6xl lg:text-[5.25rem]">{t("hero1")}<br /><span className="tech-gradient-text">{t("hero2")}</span></h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">{t("heroBody")}</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link className="tech-button" href="/signup">{t("analyze")} <span>↗</span></Link><Link className="tech-button-secondary" href="/pricing"><span className="text-cyan-300">✦</span> View plans</Link><a className="tech-button-secondary" href="#how"><span className="text-cyan-300">▶</span> {t("seeHow")}</a></div>
        <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4 text-center sm:text-left">
          {[["06",t("aiModules")],["100%",t("freeBeta")],["24/7",t("guidance")]].map(([value,label])=><div key={label} className="px-3 first:pl-0"><b className="block text-lg text-white">{value}</b><span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</span></div>)}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[590px]">
        <div className="absolute inset-8 rounded-full bg-cyan-400/20 blur-[90px]" />
        <div className="tech-panel relative overflow-hidden p-1.5">
          <div className="flex items-center justify-between border-b border-white/[.08] px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-500"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ff668c]" /><span className="h-2 w-2 rounded-full bg-[#ffc85c]" /><span className="h-2 w-2 rounded-full bg-[#35e6c4]" /></div><span>{t("tutorLive")}</span><span className="text-cyan-300">●</span></div>
          <div className="grid min-h-[390px] sm:grid-cols-[.36fr_.64fr]">
            <div className="relative flex flex-col items-center justify-between overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,.16),transparent_58%)] p-5 sm:border-b-0 sm:border-r">
              <div className="absolute inset-0 tech-grid opacity-20" /><span className="relative self-start text-[9px] font-black uppercase tracking-widest text-cyan-300">{t("tutorOnline")}</span>
              <div className="relative h-44 w-36"><div className="absolute left-1/2 top-3 h-20 w-16 -translate-x-1/2 rounded-[44%] bg-[#e1b397]"><div className="absolute -left-1 -right-1 -top-1 h-9 rounded-[50%_50%_30%_30%] bg-[#18223b]" /><div className="absolute left-3 right-3 top-9 flex justify-between"><span className="h-1.5 w-1.5 rounded-full bg-[#172036]" /><span className="h-1.5 w-1.5 rounded-full bg-[#172036]" /></div></div><div className="absolute bottom-1 left-1/2 h-20 w-28 -translate-x-1/2 rounded-t-[40px] bg-gradient-to-b from-[#5968dc] to-[#293467]" /><div className="absolute inset-0 rounded-full border border-dashed border-cyan-300/20" /></div>
              <div className="relative flex items-end gap-1 rounded-full border border-cyan-300/20 bg-cyan-300/[.06] px-3 py-2"><span className="h-2 w-1 animate-pulse rounded bg-cyan-300" /><span className="h-4 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:120ms]" /><span className="h-3 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:240ms]" /><span className="h-5 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:360ms]" /></div>
            </div>
            <div className="relative flex flex-col bg-[#edf4ff] p-6 text-[#10182e]"><div className="absolute inset-0 bg-[linear-gradient(rgba(88,101,242,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(88,101,242,.06)_1px,transparent_1px)] bg-[size:26px_26px]" /><div className="relative flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-[#5865f2]"><span>{t("board")}</span><span className="text-[#8491aa]">02 / 06</span></div><div className="relative my-auto"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#10182e] font-mono text-xs font-black text-cyan-300">02</span><h2 className="mt-4 text-2xl font-black tracking-tight">How RAG works</h2><p className="mt-3 text-sm leading-6 text-[#4b5870]">Retrieval finds the right context before the model generates an answer.</p><div className="mt-5 flex items-center gap-2 text-[10px] font-bold"><span className="rounded-lg bg-white px-2.5 py-2 shadow-sm">User query</span><span>→</span><span className="rounded-lg bg-[#dfe4ff] px-2.5 py-2">Retrieve</span><span>→</span><span className="rounded-lg bg-[#d6f7fa] px-2.5 py-2">Generate</span></div></div><div className="relative h-1 overflow-hidden rounded bg-[#d6deed]"><div className="h-full w-1/3 bg-gradient-to-r from-[#5865f2] to-[#22d3ee]" /></div></div>
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 p-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-400 text-xs text-[#07101c]">▶</span><div className="flex-1 rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 text-xs text-slate-500">{t("askPlaceholder")}</div><span className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2.5 text-xs font-bold text-cyan-300">{t("ask")}</span></div>
        </div>
        <div className="absolute -left-5 top-24 hidden rounded-xl border border-violet-300/20 bg-[#11162b]/90 px-3 py-2 text-[10px] font-bold text-violet-200 shadow-xl backdrop-blur md:block">◉ {t("voiceQuestion")}</div>
        <div className="absolute -right-5 bottom-24 hidden rounded-xl border border-cyan-300/20 bg-[#11162b]/90 px-3 py-2 text-[10px] font-bold text-cyan-200 shadow-xl backdrop-blur md:block">{t("tutor247")} ↗</div>
      </div>
    </section>

    <section id="how" className="relative z-10 border-y border-white/[.07] bg-white/[.018] py-24 lg:py-32">
      <div className="shell"><div className="mx-auto max-w-3xl text-center"><p className="tech-label text-cyan-300">{t("loopLabel")}</p><h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">{t("loopTitle")}</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">{t("loopBody")}</p></div><div className="relative mt-16 grid gap-4 lg:grid-cols-3">{steps.map(([number,title,description],index)=><article key={number} className="tech-panel group relative p-7"><div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/0 to-transparent transition group-hover:via-cyan-300/70" /><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[.04] font-mono text-xs font-bold text-cyan-300">{number}</span><span className="text-xs text-slate-700">0{index + 1} / 03</span></div><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-slate-400">{description}</p></article>)}</div></div>
    </section>

    <section id="features" className="shell relative z-10 py-24 lg:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="tech-label text-violet-300">{t("operating")}</p><h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-.04em] sm:text-5xl">{t("oneWorkspace")}<br /><span className="text-slate-500">{t("everyMove")}</span></h2></div><p className="max-w-sm leading-7 text-slate-400">{t("loopBody")}</p></div>
      <div className="mt-14 grid gap-4 lg:grid-cols-3">{features.map((feature)=><Link key={feature.title} href={feature.href} aria-label={`Open ${feature.title}`} className={`tech-panel group min-h-64 overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 ${feature.span}`}><div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/0 blur-3xl transition group-hover:bg-violet-500/20" /><div className="relative flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/[.07] text-lg text-cyan-300">{feature.icon}</span><span className="font-mono text-[10px] tracking-widest text-slate-600">MODULE_{feature.code}</span></div><h3 className="relative mt-8 text-2xl font-bold">{feature.title}</h3><p className="relative mt-3 max-w-lg leading-7 text-slate-400">{feature.description}</p><span className="relative mt-7 inline-flex text-sm font-bold text-cyan-300">Open module ↗</span></Link>)}</div>
    </section>

    <section id="mission" className="shell relative z-10 pb-24 lg:pb-32"><div className="tech-panel overflow-hidden px-7 py-16 text-center sm:px-14 lg:py-20"><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,211,238,.2),transparent_45%)]" /><div className="absolute inset-0 tech-grid opacity-40" /><div className="relative"><p className="tech-label text-cyan-300">{t("operating")}</p><h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-[-.05em] sm:text-5xl lg:text-6xl">{t("proofTitle")}</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">{t("proofBody")}</p><Link href="/signup" className="tech-button mt-9">{t("buildSystem")} <span>↗</span></Link></div></div></section>

    <footer className="border-t border-white/[.07] py-8"><div className="shell flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row"><Logo inverse /><div className="flex items-center gap-5"><Link href="/pricing" className="transition hover:text-white">Pricing</Link><p>© 2026 CareerTutor AI · Public beta</p></div></div></footer>
  </main>;
}
