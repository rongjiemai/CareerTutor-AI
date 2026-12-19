import Link from "next/link";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";

const features = [
  { code: "01", icon: "⌁", title: "Resume intelligence", description: "Transform experience and projects into a structured map of your strongest career signals.", span: "lg:col-span-2" },
  { code: "02", icon: "◎", title: "Gap radar", description: "Pinpoint the skills and proof your target role expects.", span: "" },
  { code: "03", icon: "↗", title: "Adaptive roadmap", description: "Get a focused plan that recalibrates around your goals, time, and progress.", span: "" },
  { code: "04", icon: "▶", title: "Video AI Tutor", description: "Turn any missing skill into a guided lesson, example, and practice loop.", span: "lg:col-span-2" },
];

const steps = [
  ["01", "Connect your profile", "Upload your resume and define the role you want next."],
  ["02", "Decode the opportunity", "CareerTutor compares your real evidence against the job's highest-value signals."],
  ["03", "Activate your plan", "Learn, build, practice, and track the moves that close the gap."],
];

export default function Home() {
  return <main className="tech-page min-h-screen overflow-hidden text-white">
    <BetaNotice />
    <nav className="shell relative z-30 flex h-20 items-center justify-between border-b border-white/[.07]">
      <Logo inverse />
      <div className="hidden items-center gap-8 text-sm font-semibold text-slate-400 md:flex">
        <a href="#how" className="transition hover:text-white">How it works</a>
        <a href="#features" className="transition hover:text-white">AI workspace</a>
        <a href="#mission" className="transition hover:text-white">Why CareerTutor</a>
      </div>
      <div className="flex items-center gap-3"><Link className="hidden text-sm font-bold text-slate-300 transition hover:text-white sm:block" href="/login">Log in</Link><Link className="tech-button min-h-10 px-4 text-sm" href="/signup">Start free <span>↗</span></Link></div>
    </nav>

    <section className="shell relative z-10 grid min-h-[720px] items-center gap-16 py-20 lg:grid-cols-[1.03fr_.97fr] lg:py-24">
      <div className="hero-orb -left-72 -top-40 bg-[#5b5ff7]/25" />
      <div className="hero-orb -right-64 top-10 bg-[#16d9e3]/15" />
      <div className="relative">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.06] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.18em] text-cyan-300"><span className="status-dot" /> AI career intelligence · Online</div>
        <h1 className="display max-w-3xl text-5xl font-black leading-[.96] tracking-[-.06em] sm:text-6xl lg:text-[5.25rem]">Your career path,<br /><span className="tech-gradient-text">decoded by AI.</span></h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">Turn your resume and target job into a precise skill map, evidence score, and personalized learning system.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link className="tech-button" href="/signup">Analyze my career <span>↗</span></Link><a className="tech-button-secondary" href="#how"><span className="text-cyan-300">▶</span> See how it works</a></div>
        <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4 text-center sm:text-left">
          {[["06","AI modules"],["100%","Free beta"],["24/7","Guidance"]].map(([value,label])=><div key={label} className="px-3 first:pl-0"><b className="block text-lg text-white">{value}</b><span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</span></div>)}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[590px]">
        <div className="absolute inset-8 rounded-full bg-cyan-400/20 blur-[90px]" />
        <div className="tech-panel relative overflow-hidden p-1.5">
          <div className="flex items-center justify-between border-b border-white/[.08] px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-500"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ff668c]" /><span className="h-2 w-2 rounded-full bg-[#ffc85c]" /><span className="h-2 w-2 rounded-full bg-[#35e6c4]" /></div><span>Interactive tutor / live</span><span className="text-cyan-300">●</span></div>
          <div className="grid min-h-[390px] sm:grid-cols-[.36fr_.64fr]">
            <div className="relative flex flex-col items-center justify-between overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,.16),transparent_58%)] p-5 sm:border-b-0 sm:border-r">
              <div className="absolute inset-0 tech-grid opacity-20" /><span className="relative self-start text-[9px] font-black uppercase tracking-widest text-cyan-300">Tutor online</span>
              <div className="relative h-44 w-36"><div className="absolute left-1/2 top-3 h-20 w-16 -translate-x-1/2 rounded-[44%] bg-[#e1b397]"><div className="absolute -left-1 -right-1 -top-1 h-9 rounded-[50%_50%_30%_30%] bg-[#18223b]" /><div className="absolute left-3 right-3 top-9 flex justify-between"><span className="h-1.5 w-1.5 rounded-full bg-[#172036]" /><span className="h-1.5 w-1.5 rounded-full bg-[#172036]" /></div></div><div className="absolute bottom-1 left-1/2 h-20 w-28 -translate-x-1/2 rounded-t-[40px] bg-gradient-to-b from-[#5968dc] to-[#293467]" /><div className="absolute inset-0 rounded-full border border-dashed border-cyan-300/20" /></div>
              <div className="relative flex items-end gap-1 rounded-full border border-cyan-300/20 bg-cyan-300/[.06] px-3 py-2"><span className="h-2 w-1 animate-pulse rounded bg-cyan-300" /><span className="h-4 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:120ms]" /><span className="h-3 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:240ms]" /><span className="h-5 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:360ms]" /></div>
            </div>
            <div className="relative flex flex-col bg-[#edf4ff] p-6 text-[#10182e]"><div className="absolute inset-0 bg-[linear-gradient(rgba(88,101,242,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(88,101,242,.06)_1px,transparent_1px)] bg-[size:26px_26px]" /><div className="relative flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-[#5865f2]"><span>Concept board</span><span className="text-[#8491aa]">02 / 06</span></div><div className="relative my-auto"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#10182e] font-mono text-xs font-black text-cyan-300">02</span><h2 className="mt-4 text-2xl font-black tracking-tight">How RAG works</h2><p className="mt-3 text-sm leading-6 text-[#4b5870]">Retrieval finds the right context before the model generates an answer.</p><div className="mt-5 flex items-center gap-2 text-[10px] font-bold"><span className="rounded-lg bg-white px-2.5 py-2 shadow-sm">User query</span><span>→</span><span className="rounded-lg bg-[#dfe4ff] px-2.5 py-2">Retrieve</span><span>→</span><span className="rounded-lg bg-[#d6f7fa] px-2.5 py-2">Generate</span></div></div><div className="relative h-1 overflow-hidden rounded bg-[#d6deed]"><div className="h-full w-1/3 bg-gradient-to-r from-[#5865f2] to-[#22d3ee]" /></div></div>
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 p-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-400 text-xs text-[#07101c]">▶</span><div className="flex-1 rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 text-xs text-slate-500">Interrupt and ask a question…</div><span className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2.5 text-xs font-bold text-cyan-300">Ask</span></div>
        </div>
        <div className="absolute -left-5 top-24 hidden rounded-xl border border-violet-300/20 bg-[#11162b]/90 px-3 py-2 text-[10px] font-bold text-violet-200 shadow-xl backdrop-blur md:block">◉ Voice question</div>
        <div className="absolute -right-5 bottom-24 hidden rounded-xl border border-cyan-300/20 bg-[#11162b]/90 px-3 py-2 text-[10px] font-bold text-cyan-200 shadow-xl backdrop-blur md:block">24/7 tutor ↗</div>
      </div>
    </section>

    <section id="how" className="relative z-10 border-y border-white/[.07] bg-white/[.018] py-24 lg:py-32">
      <div className="shell"><div className="mx-auto max-w-3xl text-center"><p className="tech-label text-cyan-300">Signal → strategy → progress</p><h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">A smarter loop for career growth.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">CareerTutor replaces generic advice with a system grounded in your evidence and the role you actually want.</p></div><div className="relative mt-16 grid gap-4 lg:grid-cols-3">{steps.map(([number,title,description],index)=><article key={number} className="tech-panel group relative p-7"><div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/0 to-transparent transition group-hover:via-cyan-300/70" /><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[.04] font-mono text-xs font-bold text-cyan-300">{number}</span><span className="text-xs text-slate-700">0{index + 1} / 03</span></div><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-slate-400">{description}</p></article>)}</div></div>
    </section>

    <section id="features" className="shell relative z-10 py-24 lg:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="tech-label text-violet-300">Career operating system</p><h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-.04em] sm:text-5xl">One intelligent workspace.<br /><span className="text-slate-500">Every next move.</span></h2></div><p className="max-w-sm leading-7 text-slate-400">A connected toolkit that turns career uncertainty into measurable progress.</p></div>
      <div className="mt-14 grid gap-4 lg:grid-cols-3">{features.map((feature)=><article key={feature.title} className={`tech-panel group min-h-64 overflow-hidden p-7 ${feature.span}`}><div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/0 blur-3xl transition group-hover:bg-violet-500/20" /><div className="relative flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/[.07] text-lg text-cyan-300">{feature.icon}</span><span className="font-mono text-[10px] tracking-widest text-slate-600">MODULE_{feature.code}</span></div><h3 className="relative mt-8 text-2xl font-bold">{feature.title}</h3><p className="relative mt-3 max-w-lg leading-7 text-slate-400">{feature.description}</p><span className="relative mt-7 inline-flex text-sm font-bold text-cyan-300">Explore module ↗</span></article>)}</div>
    </section>

    <section id="mission" className="shell relative z-10 pb-24 lg:pb-32"><div className="tech-panel overflow-hidden px-7 py-16 text-center sm:px-14 lg:py-20"><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,211,238,.2),transparent_45%)]" /><div className="absolute inset-0 tech-grid opacity-40" /><div className="relative"><p className="tech-label text-cyan-300">Your next role is a system to solve</p><h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-[-.05em] sm:text-5xl lg:text-6xl">Stop collecting advice.<br /><span className="tech-gradient-text">Start building proof.</span></h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">Know what matters, what is missing, and exactly what to do next.</p><Link href="/signup" className="tech-button mt-9">Build my career system <span>↗</span></Link></div></div></section>

    <footer className="border-t border-white/[.07] py-8"><div className="shell flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row"><Logo inverse /><p>© 2026 CareerTutor AI · Public beta</p></div></footer>
  </main>;
}
