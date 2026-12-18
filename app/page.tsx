import Link from "next/link";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";

const features = [
  ["01", "Resume Analysis", "Turn experience, projects, and skills into a clear candidate profile."],
  ["02", "Skill Gap Analysis", "See which requirements you meet, which are weak, and which are truly missing."],
  ["03", "Personalized Roadmap", "Follow a focused plan built around your timeline and target role."],
  ["04", "AI Tutor", "Learn each missing skill through explanations, practice, projects, and checks."],
  ["05", "Interview Preparation", "Practice the technical and behavioral questions your target job is likely to ask."],
  ["06", "Honest Resume Coach", "Strengthen your story without inventing experience you do not have."],
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <BetaNotice />
      <nav className="shell flex h-20 items-center justify-between">
        <Logo />
        <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <a href="#how">How it works</a><a href="#features">Features</a><a href="#mission">Why CareerTutor</a>
        </div>
        <div className="flex items-center gap-3"><Link className="hidden text-sm font-bold sm:block" href="/login">Log in</Link><Link className="btn btn-primary min-h-10 px-4 text-sm" href="/signup">Get started</Link></div>
      </nav>

      <section className="relative border-y border-[#edf0f6] bg-[radial-gradient(circle_at_20%_20%,#eef0ff_0,transparent_35%),radial-gradient(circle_at_80%_70%,#e5fbf5_0,transparent_30%)] py-20 lg:py-28">
        <div className="shell grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow mb-5">Your career, made actionable</p>
            <h1 className="display max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-.045em] sm:text-6xl">Turn Your Dream Job Into a <span className="bg-gradient-to-r from-[#4f6df5] to-[#7959de] bg-clip-text text-transparent">Learning Plan</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#68738a]">Upload your resume, choose your target job, and let AI show you exactly what to learn next.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link className="btn btn-primary" href="/signup">Analyze My Career <span aria-hidden>→</span></Link><a className="btn btn-secondary" href="#how">See how it works</a></div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#68738a]"><span>✓ Evidence-based guidance</span><span>✓ No fake resume claims</span><span>✓ Built for ambitious students</span></div>
          </div>
          <div className="card relative p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#e7ebf2] pb-5"><div><p className="text-xs font-bold uppercase tracking-widest text-[#8390a8]">Career readiness</p><h2 className="mt-1 text-xl font-extrabold">AI Software Engineer Intern</h2></div><span className="rounded-full bg-[#e8f8f3] px-3 py-1 text-sm font-extrabold text-[#168565]">68% match</span></div>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#edf0f5]"><div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#4f6df5] to-[#7c5ce7]" /></div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2"><Insight title="Your strengths" tone="green" items={["Python & Java", "Backend systems", "Git & Docker"]} /><Insight title="Priority gaps" tone="purple" items={["PyTorch", "RAG systems", "AWS deployment"]} /></div>
            <div className="mt-5 rounded-2xl bg-[#f4f5ff] p-5"><p className="text-xs font-black uppercase tracking-wider text-[#5368cb]">Your next move</p><p className="mt-2 font-bold">Build and deploy a PyTorch inference API</p><p className="mt-1 text-sm text-[#68738a]">Estimated time: 2 weeks · Adds evidence for 3 job requirements</p></div>
          </div>
        </div>
      </section>

      <section id="how" className="shell py-24 text-center"><p className="eyebrow">Simple by design</p><h2 className="mt-3 text-4xl font-extrabold tracking-tight">From “Am I qualified?” to “Here’s what I do next.”</h2><div className="mt-14 grid gap-5 md:grid-cols-3">{[["1", "Add your resume", "We map your real skills, evidence, projects, and experience."],["2", "Choose a target job", "We break the job description into clear, weighted requirements."],["3", "Follow your roadmap", "Get a prioritized plan to learn, build, verify, and apply."]].map(([n,t,d])=><div key={n} className="card p-8 text-left"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#eef0ff] font-black text-[#4f6df5]">{n}</span><h3 className="mt-6 text-xl font-extrabold">{t}</h3><p className="mt-3 leading-7 text-[#68738a]">{d}</p></div>)}</div></section>
      <section id="features" className="bg-[#f7f8fc] py-24"><div className="shell"><p className="eyebrow">One connected system</p><h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight">Everything you need to become a stronger candidate.</h2><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{features.map(([n,t,d])=><article key={t} className="rounded-2xl border border-[#e2e6ef] bg-white p-7"><span className="text-sm font-black text-[#8a96ab]">{n}</span><h3 className="mt-6 text-xl font-extrabold">{t}</h3><p className="mt-3 leading-7 text-[#68738a]">{d}</p></article>)}</div></div></section>
      <section id="mission" className="shell py-24"><div className="rounded-[28px] bg-[#15213d] px-7 py-16 text-center text-white sm:px-14"><p className="eyebrow !text-[#91a3ff]">Stop guessing</p><h2 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight">Your target job should shape what you learn next.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-[#bac4d7]">CareerTutor AI turns job requirements into an honest, evidence-based plan—so every course, project, and practice session moves you closer to the role you want.</p><Link href="/signup" className="btn mt-8 bg-white !text-[#15213d]">Build my career plan</Link></div></section>
      <footer className="border-t border-[#e6eaf1] py-8"><div className="shell flex flex-col items-center justify-between gap-4 text-sm text-[#68738a] sm:flex-row"><Logo /><p>© 2026 CareerTutor AI. Built for the next step.</p></div></footer>
    </main>
  );
}

function Insight({ title, tone, items }: { title: string; tone: "green" | "purple"; items: string[] }) {
  return <div className="rounded-2xl border border-[#e4e8ef] p-5"><p className="font-extrabold">{title}</p><ul className="mt-3 space-y-2 text-sm text-[#68738a]">{items.map(item=><li key={item} className="flex gap-2"><span className={tone === "green" ? "text-[#2ebd91]" : "text-[#7c5ce7]"}>●</span>{item}</li>)}</ul></div>;
}
