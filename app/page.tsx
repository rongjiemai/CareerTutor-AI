import Link from "next/link";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";

const features = [
  { number: "01", icon: "⌁", title: "Resume signal scan", description: "Turn projects, experience, and skills into an honest evidence map.", tone: "bg-[#d9ff72]" },
  { number: "02", icon: "◌", title: "Skill gap radar", description: "See exactly which job requirements are strong, weak, or still missing.", tone: "bg-[#dcd5ff]" },
  { number: "03", icon: "↗", title: "Adaptive roadmap", description: "Follow a focused plan shaped around your timeline and target role.", tone: "bg-[#ffcfb6]" },
  { number: "04", icon: "▶", title: "Video AI Tutor", description: "Turn a missing skill into a narrated lesson with examples and practice.", tone: "bg-[#bdeee4]" },
  { number: "05", icon: "◎", title: "Interview studio", description: "Practice the questions your target role is most likely to ask.", tone: "bg-[#ffe68a]" },
  { number: "06", icon: "✎", title: "Honest resume coach", description: "Strengthen your story without inventing experience you do not have.", tone: "bg-[#cfe1ff]" },
];

const steps = [
  ["01", "Bring your evidence", "Upload a resume and tell us the role you actually want."],
  ["02", "See the real gap", "We compare your proof—not just keywords—against the job."],
  ["03", "Build your next move", "Get a practical path to learn, build, practice, and apply."],
];

export default function Home() {
  return <main className="overflow-hidden bg-[#f5f3ec]">
    <BetaNotice />
    <nav className="shell flex h-20 items-center justify-between">
      <Logo />
      <div className="hidden items-center gap-8 text-sm font-bold text-[#596158] md:flex"><a href="#how" className="hover:text-[#11190f]">How it works</a><a href="#features" className="hover:text-[#11190f]">Toolkit</a><a href="#mission" className="hover:text-[#11190f]">Our promise</a></div>
      <div className="flex items-center gap-3"><Link className="hidden text-sm font-extrabold sm:block" href="/login">Log in</Link><Link className="btn btn-primary min-h-10 px-4 text-sm" href="/signup">Start free</Link></div>
    </nav>

    <section className="shell relative overflow-hidden rounded-[32px] bg-[#10170e] px-6 py-16 text-white sm:px-10 lg:px-14 lg:py-20">
      <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full border-[72px] border-[#d9ff72]/10" />
      <div className="absolute bottom-0 left-[45%] h-px w-64 rotate-[-28deg] bg-gradient-to-r from-transparent via-[#d9ff72]/70 to-transparent" />
      <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="mb-6 flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-[#d9ff72]"><span className="h-2 w-2 rounded-full bg-[#d9ff72] shadow-[0_0_16px_#d9ff72]" />Career clarity, on demand</p>
          <h1 className="display max-w-3xl text-5xl font-black leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">Stop guessing.<br /><span className="text-[#d9ff72]">Build toward</span><br />the role.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#b9c1b6]">CareerTutor turns your resume and target job into a clear, evidence-based learning path—then helps you follow it.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link className="btn bg-[#d9ff72] text-[#11190f] shadow-[0_14px_36px_rgba(217,255,114,.18)] hover:-translate-y-0.5" href="/signup">Analyze my career <span aria-hidden>↗</span></Link><a className="btn border-white/20 bg-white/5 text-white hover:bg-white/10" href="#how">See the method</a></div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-wide text-[#899187]"><span>✓ Evidence first</span><span>✓ Free beta</span><span>✓ No fake claims</span></div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-4 rotate-3 rounded-[30px] border border-[#d9ff72]/20 bg-[#d9ff72]/5" />
          <div className="relative rounded-[26px] border border-white/15 bg-[#1b2518]/95 p-5 shadow-2xl backdrop-blur sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5"><div><p className="text-[10px] font-black uppercase tracking-[.2em] text-[#8d9989]">Target trajectory</p><h2 className="mt-2 text-xl font-black">AI Software Engineer</h2></div><span className="rounded-full bg-[#d9ff72] px-3 py-1.5 text-xs font-black text-[#11190f]">68% ready</span></div>
            <div className="relative mt-7 grid place-items-center py-2">
              <div className="grid h-44 w-44 place-items-center rounded-full border border-dashed border-[#d9ff72]/30 bg-[radial-gradient(circle,#263421_0,transparent_68%)]">
                <div className="grid h-28 w-28 place-items-center rounded-full border-[10px] border-[#d9ff72] border-r-white/10 text-center shadow-[0_0_35px_rgba(217,255,114,.14)]"><span><b className="block text-3xl font-black">68</b><span className="text-[10px] font-bold uppercase text-[#9ba397]">match</span></span></div>
              </div>
              <span className="absolute right-[9%] top-[12%] rounded-full border border-white/10 bg-[#222c20] px-3 py-2 text-[10px] font-bold text-[#c9d0c6]">Python ✓</span>
              <span className="absolute bottom-[9%] left-[4%] rounded-full border border-white/10 bg-[#222c20] px-3 py-2 text-[10px] font-bold text-[#c9d0c6]">RAG +12%</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-white/[.06] p-4"><p className="text-[10px] font-black uppercase tracking-wider text-[#8d9989]">Strong signal</p><p className="mt-2 text-sm font-extrabold">Backend systems</p></div><div className="rounded-2xl bg-[#d9ff72] p-4 text-[#11190f]"><p className="text-[10px] font-black uppercase tracking-wider opacity-60">Next move</p><p className="mt-2 text-sm font-extrabold">Deploy a RAG project ↗</p></div></div>
          </div>
        </div>
      </div>
    </section>

    <section id="how" className="shell py-24 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">The path, not the noise</p><h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">From “Am I ready?” to “Here’s my next move.”</h2><p className="mt-5 max-w-md leading-7 text-[#697067]">A simple loop that keeps every course, project, and practice session connected to the job you want.</p></div><div className="relative space-y-3 before:absolute before:bottom-10 before:left-7 before:top-10 before:w-px before:bg-[#c9cec5]">{steps.map(([number,title,description],index)=><article key={number} className={`relative flex gap-5 rounded-[24px] border border-[#d8dbd2] p-6 ${index === 1 ? "bg-[#10170e] text-white lg:translate-x-8" : "bg-[#fbfaf6]"}`}><span className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full text-sm font-black ${index === 1 ? "bg-[#d9ff72] text-[#11190f]" : "bg-[#e7e5dc] text-[#11190f]"}`}>{number}</span><div><h3 className="text-xl font-black">{title}</h3><p className={`mt-2 leading-7 ${index === 1 ? "text-[#abb4a8]" : "text-[#697067]"}`}>{description}</p></div></article>)}</div></div>
    </section>

    <section id="features" className="bg-[#10170e] py-24 text-white lg:py-32">
      <div className="shell"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="text-xs font-black uppercase tracking-[.18em] text-[#d9ff72]">Your career operating system</p><h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-.04em] sm:text-5xl">One workspace.<br />Every next step.</h2></div><p className="max-w-sm leading-7 text-[#9aa396]">Designed to move you from evidence to action—without generic advice or random course collecting.</p></div><div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{features.map((feature)=><article key={feature.title} className="group rounded-[26px] border border-white/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25"><div className="flex items-center justify-between"><span className={`grid h-12 w-12 place-items-center rounded-2xl text-lg font-black text-[#11190f] ${feature.tone}`}>{feature.icon}</span><span className="text-xs font-black text-[#5f695c]">{feature.number}</span></div><h3 className="mt-7 text-xl font-black">{feature.title}</h3><p className="mt-3 leading-7 text-[#9da69a]">{feature.description}</p><span className="mt-6 inline-flex text-sm font-black text-[#d9ff72] opacity-0 transition group-hover:opacity-100">Explore feature ↗</span></article>)}</div></div>
    </section>

    <section id="mission" className="shell py-20 lg:py-28">
      <div className="relative overflow-hidden rounded-[32px] bg-[#d9ff72] px-7 py-16 text-[#11190f] sm:px-14 lg:py-20"><div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border-[45px] border-[#11190f]/10" /><p className="text-xs font-black uppercase tracking-[.18em]">Our promise</p><h2 className="relative mt-4 max-w-4xl text-4xl font-black tracking-[-.045em] sm:text-5xl lg:text-6xl">Your target job should shape what you learn next.</h2><div className="relative mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><p className="max-w-2xl text-lg leading-8 text-[#35412f]">CareerTutor turns job requirements into an honest plan—so your time creates proof, confidence, and momentum.</p><Link href="/signup" className="btn shrink-0 bg-[#11190f] text-white">Build my path ↗</Link></div></div>
    </section>

    <footer className="border-t border-[#d8dbd2] py-8"><div className="shell flex flex-col items-center justify-between gap-4 text-sm text-[#697067] sm:flex-row"><Logo /><p>© 2026 CareerTutor AI · Public beta</p></div></footer>
  </main>;
}
