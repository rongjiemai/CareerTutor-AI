"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";
import { CareerVideoGallery } from "@/components/career-video-gallery";

const previewSteps = [
  { label: "01 · Understand", title: "What does a product analyst actually do?", body: "A product analyst turns user behavior into decisions: what to build, what to improve, and how to measure whether it worked.", visual: "question" },
  { label: "02 · Connect", title: "Your experience already contains signals", body: "Your dashboard project proves SQL and visualization. The missing evidence is experimentation and a clearly measured product outcome.", visual: "evidence" },
  { label: "03 · Practice", title: "Build one portfolio-ready experiment", body: "Define a funnel, write an A/B test hypothesis, analyze a sample result, and present one recommendation in a concise case study.", visual: "practice" },
];

const capabilities = [
  { icon: "⌁", title: "Ask anything", body: "Start with any missing skill, interview question, or confusing job requirement." },
  { icon: "↯", title: "Interrupt anytime", body: "Pause the explanation, ask a follow-up, and continue from the exact point you need." },
  { icon: "◎", title: "Personal to your goal", body: "Every lesson connects back to your resume, target role, and strongest missing evidence." },
  { icon: "↗", title: "Turn learning into proof", body: "Finish with a project, practice task, or resume bullet—not another forgotten video." },
];

const modules = [
  ["01", "Resume", "Find the career evidence you already have."],
  ["02", "Target role", "Translate a job description into real requirements."],
  ["03", "Gap map", "See what is missing and what matters most."],
  ["04", "AI Tutor", "Learn each gap through an interactive lesson."],
];

function speakPreview(step: number) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const item = previewSteps[step];
  const utterance = new SpeechSynthesisUtterance(`${item.title}. ${item.body}`);
  utterance.rate = 0.94;
  utterance.pitch = 1.03;
  window.speechSynthesis.speak(utterance);
}

export default function Home() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const lesson = previewSteps[activeStep];

  useEffect(() => () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function toggleSpeech() {
    if (!("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    speakPreview(activeStep);
    setSpeaking(true);
    const timer = window.setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        setSpeaking(false);
        window.clearInterval(timer);
      }
    }, 250);
  }

  function chooseStep(index: number) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    setActiveStep(index);
  }

  return (
    <main className="vt-page min-h-screen overflow-hidden text-[#12121a]">
      <div className="border-b border-[#15151d]/10 bg-[#15151d] px-4 py-2.5 text-center text-xs font-bold text-white sm:text-sm">
        <span className="me-2 inline-block h-2 w-2 rounded-full bg-[#78e7dd]" />{t("beta")} · No payment required to explore the demo
      </div>

      <nav className="vt-shell relative z-40 flex h-[76px] items-center justify-between">
        <Logo />
        <div className="hidden items-center gap-8 text-sm font-bold text-[#4c4b58] md:flex">
          <a href="#experience" className="transition hover:text-[#7857e8]">Experience</a>
          <a href="#video-lessons" className="transition hover:text-[#7857e8]">Videos</a>
          <a href="#how" className="transition hover:text-[#7857e8]">How it works</a>
          <a href="#features" className="transition hover:text-[#7857e8]">Features</a>
          <Link href="/pricing" className="transition hover:text-[#7857e8]">Pricing</Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block"><LanguageSwitcher compact /></div>
          <Link href="/login" className="hidden px-2 text-sm font-extrabold text-[#33323d] lg:block">{t("login")}</Link>
          <Link href="/signup" className="vt-button vt-button-dark min-h-10 px-4 text-sm sm:px-5">Start free <span>↗</span></Link>
        </div>
      </nav>

      <section className="vt-shell relative grid items-center gap-10 pb-20 pt-12 lg:min-h-[760px] lg:grid-cols-[.82fr_1.18fr] lg:gap-14 lg:pb-28 lg:pt-20">
        <div className="vt-glow vt-glow-cyan -left-72 top-0" />
        <div className="vt-glow vt-glow-purple right-[-330px] top-[-120px]" />
        <div className="relative z-10 min-w-0">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#6e58d6]/20 bg-white/70 px-3 py-1.5 text-[11px] font-black uppercase tracking-[.14em] text-[#6e58d6] shadow-sm backdrop-blur"><span className="h-2 w-2 rounded-full bg-[#7b5ce4]" /> Live career learning</div>
          <h1 className="vt-display max-w-2xl text-[3.4rem] leading-[.94] tracking-[-.055em] sm:text-[4.6rem] lg:text-[5.4rem]">Your dream role.<br /><span className="vt-gradient-text">Explained.</span><br />Practiced.<span className="block sm:inline"> Proven.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#5c5a67]">Upload your resume, choose a target job, and learn every missing skill with a tutor that explains, listens, and adapts to you.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/signup" className="vt-button vt-button-primary">Build my career plan <span>↗</span></Link>
            <Link href="/tutor-demo" className="vt-button vt-button-quiet"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#e8e0ff] text-[10px] text-[#694bd0]">▶</span> Try the live tutor</Link>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs font-bold text-[#777481]"><span className="text-[#6e58d6]">✦</span> Free public beta · browser voice · no video API cost</p>
        </div>

        <div id="experience" className="relative z-10 mx-auto w-full min-w-0 max-w-[760px] scroll-mt-24">
          <div className="vt-player relative overflow-hidden rounded-[34px] border border-white/80 bg-[#ddd6ff] p-2 shadow-[0_35px_90px_rgba(89,71,145,.22)] sm:rounded-[42px] sm:p-3">
            <div className="relative min-h-[500px] overflow-hidden rounded-[27px] bg-[linear-gradient(135deg,#f7f5ff_0%,#e5f9fa_54%,#d8cdfc_100%)] sm:min-h-[560px] sm:rounded-[33px]">
              <div className="vt-player-grid absolute inset-0 opacity-55" />
              <div className="relative flex items-center justify-between p-5 sm:p-7"><span className="rounded-full border border-white/90 bg-white/70 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.15em] text-[#6650bd] shadow-sm">Interactive lesson</span><span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[.12em] text-[#5a5970]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#26b7a6]" /> Nova is live</span></div>

              <div className="relative grid gap-5 px-5 pb-24 sm:px-7 md:grid-cols-[1fr_190px] md:items-center">
                <div className="rounded-[25px] border border-white bg-white/82 p-6 shadow-[0_24px_55px_rgba(79,70,115,.12)] backdrop-blur-xl sm:p-8">
                  <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-black uppercase tracking-[.14em] text-[#7057d2]">{lesson.label}</span><span className="text-[10px] font-bold text-[#918da0]">{activeStep + 1} / {previewSteps.length}</span></div>
                  <h2 className="mt-8 text-2xl font-black leading-tight tracking-[-.035em] text-[#171622] sm:text-3xl">{lesson.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#5e5b69]">{lesson.body}</p>
                  <div className="mt-7 min-h-24 rounded-2xl bg-[#f5f3fb] p-4">
                    {lesson.visual === "question" && <div className="flex h-16 items-center justify-center gap-2 text-xs font-black text-[#514d5d]"><span className="rounded-xl bg-white px-3 py-2 shadow-sm">User behavior</span><span>→</span><span className="rounded-xl bg-[#e2dbff] px-3 py-2">Insight</span><span>→</span><span className="rounded-xl bg-[#d6f5f2] px-3 py-2">Decision</span></div>}
                    {lesson.visual === "evidence" && <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-black"><span className="rounded-xl bg-white p-3 text-[#4f4c59]">SQL<br /><b className="text-[#29a996]">Strong</b></span><span className="rounded-xl bg-white p-3 text-[#4f4c59]">Dashboards<br /><b className="text-[#29a996]">Strong</b></span><span className="rounded-xl bg-white p-3 text-[#4f4c59]">A/B testing<br /><b className="text-[#e48656]">Build next</b></span></div>}
                    {lesson.visual === "practice" && <div className="space-y-2 text-xs font-bold text-[#55515f]"><div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#7657dc] text-white">1</span> Define one product funnel</div><div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#7657dc] text-white">2</span> Test one measurable hypothesis</div><div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#7657dc] text-white">3</span> Publish the evidence</div></div>}
                  </div>
                </div>

                <div className="relative mx-auto hidden h-[330px] w-[180px] md:block">
                  <div className="absolute inset-x-3 bottom-4 h-8 rounded-full bg-[#5c4c90]/20 blur-xl" />
                  <div className={`vt-avatar absolute inset-x-0 top-2 h-[295px] ${speaking ? "vt-avatar-speaking" : ""}`}>
                    <div className="absolute left-1/2 top-7 h-[126px] w-[110px] -translate-x-1/2 rounded-[48%_48%_43%_43%] bg-gradient-to-b from-[#e8b08f] to-[#bd8068] shadow-xl"><div className="absolute -left-2 -right-2 -top-5 h-16 rounded-[54%_54%_30%_30%] bg-[#23213a]" /><span className="career-blink absolute left-7 top-[60px] h-2 w-2.5 rounded-full bg-[#262239]" /><span className="career-blink absolute right-7 top-[60px] h-2 w-2.5 rounded-full bg-[#262239]" /><span className={`absolute left-1/2 top-[92px] -translate-x-1/2 rounded-full bg-[#934f58] ${speaking ? "career-talk h-3 w-5" : "h-1.5 w-7"}`} /></div>
                    <div className="absolute bottom-0 left-1/2 h-[155px] w-[165px] -translate-x-1/2 rounded-t-[65px] bg-gradient-to-b from-[#6d5bd0] to-[#2e2959] shadow-xl"><span className="absolute left-1/2 top-16 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-black tracking-[.15em] text-[#4d3ca8]">NOVA</span></div>
                  </div>
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-[22px] border border-white bg-white/88 p-2 shadow-[0_18px_45px_rgba(67,55,110,.16)] backdrop-blur-xl sm:inset-x-7 sm:bottom-7"><div className="flex items-center gap-2"><button type="button" onClick={toggleSpeech} aria-label={speaking ? "Mute preview" : "Hear lesson preview"} className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-black transition ${speaking ? "bg-[#181623] text-white" : "bg-[#eee9ff] text-[#694dcc]"}`}>{speaking ? "Ⅱ" : "▶"}</button><div className="hidden min-w-0 flex-1 px-2 sm:block"><p className="truncate text-xs font-black text-[#302e39]">{speaking ? "Nova is explaining this step…" : "Play this interactive lesson"}</p><p className="mt-0.5 truncate text-[10px] text-[#85818e]">You can interrupt and ask a question anytime</p></div><div className="ms-auto flex gap-1.5">{previewSteps.map((step, index) => <button type="button" key={step.label} onClick={() => chooseStep(index)} aria-label={`Open lesson step ${index + 1}`} aria-current={activeStep === index ? "step" : undefined} className={`h-2.5 rounded-full transition-all ${activeStep === index ? "w-8 bg-[#7358d5]" : "w-2.5 bg-[#cfccd6] hover:bg-[#9e97b5]"}`} />)}</div></div></div>
            </div>
          </div>
          <div className="absolute -left-5 top-36 hidden rounded-2xl border border-white bg-white/90 px-4 py-3 text-xs font-extrabold text-[#4f4963] shadow-xl backdrop-blur lg:block">◉ Ask by voice</div>
          <div className="absolute -right-4 bottom-28 hidden rounded-2xl border border-white bg-white/90 px-4 py-3 text-xs font-extrabold text-[#4f4963] shadow-xl backdrop-blur lg:block">↯ Interrupt anytime</div>
        </div>
      </section>

      <CareerVideoGallery />

      <section id="how" className="border-y border-[#17151f]/8 bg-white/72 py-24 sm:py-32"><div className="vt-shell"><div className="mx-auto max-w-3xl text-center"><p className="vt-eyebrow">Learning that responds</p><h2 className="vt-display mt-4 text-4xl leading-tight tracking-[-.04em] sm:text-6xl">Not another course.<br /><span className="text-[#7a5bd8]">A conversation that teaches.</span></h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#65616d]">CareerTutor turns your real career gap into an explanation, lets you stop whenever something is unclear, then gives you a way to prove the skill.</p></div>
        <div className="mt-16 grid gap-5 lg:grid-cols-2"><article className="vt-soft-card relative min-h-[440px] overflow-hidden p-7 sm:p-10"><p className="vt-eyebrow">Real-time interaction</p><h3 className="mt-4 max-w-md text-3xl font-black tracking-[-.035em] sm:text-4xl">Pause. Ask why. Try again.</h3><p className="mt-4 max-w-lg leading-7 text-[#686470]">The lesson does not keep running past you. Ask for a simpler explanation, another example, or a practice question.</p><div className="absolute inset-x-7 bottom-7 rounded-[26px] border border-white bg-white/80 p-5 shadow-xl backdrop-blur sm:inset-x-10"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#ede7ff] text-[#7053d3]">◉</span><div><b className="text-sm">“Can you explain that with my project?”</b><p className="mt-1 text-xs text-[#817d88]">Nova pauses and rebuilds the example around your experience.</p></div></div></div></article>
        <article className="relative min-h-[440px] overflow-hidden rounded-[34px] bg-[#17151f] p-7 text-white shadow-[0_30px_70px_rgba(22,19,36,.16)] sm:p-10"><p className="vt-eyebrow text-[#9eece4]">Career context</p><h3 className="mt-4 max-w-md text-3xl font-black tracking-[-.035em] sm:text-4xl">It remembers what you are working toward.</h3><p className="mt-4 max-w-lg leading-7 text-[#aaa6b2]">Your target job shapes the examples, the depth, and the proof you build next.</p><div className="mt-10 grid gap-2.5 text-sm font-bold"><div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><span className="me-3 text-[#9eece4]">01</span> Target role requirements</div><div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><span className="me-3 text-[#c5b3ff]">02</span> Resume evidence and missing skills</div><div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><span className="me-3 text-[#f5c9a6]">03</span> Learning progress and next action</div></div></article></div>
      </div></section>

      <section id="features" className="vt-shell py-24 sm:py-32"><div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><p className="vt-eyebrow">One adaptive workspace</p><h2 className="vt-display mt-4 max-w-3xl text-4xl leading-tight tracking-[-.04em] sm:text-6xl">From “I’m not qualified”<br />to “here’s the proof.”</h2></div><p className="max-w-sm leading-7 text-[#6d6974]">Every part of the product works toward one outcome: helping you become more credible for the role you want.</p></div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{capabilities.map((item, index) => <article key={item.title} className="group rounded-[28px] border border-[#1d1928]/10 bg-white/65 p-6 shadow-[0_18px_45px_rgba(47,37,81,.06)] transition hover:-translate-y-1 hover:bg-white"><div className={`grid h-12 w-12 place-items-center rounded-2xl text-lg ${index % 2 ? "bg-[#dff6f3] text-[#188f82]" : "bg-[#ece6ff] text-[#6f52cf]"}`}>{item.icon}</div><h3 className="mt-7 text-xl font-black">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#6d6975]">{item.body}</p></article>)}</div>
      </section>

      <section className="bg-[#17151f] py-24 text-white sm:py-32"><div className="vt-shell"><div className="mx-auto max-w-3xl text-center"><p className="vt-eyebrow text-[#9eece4]">How CareerTutor thinks</p><h2 className="vt-display mt-4 text-4xl tracking-[-.04em] sm:text-6xl">One question becomes<br />career momentum.</h2></div><div className="relative mt-16 grid gap-3 lg:grid-cols-4">{modules.map(([number, title, body], index) => <article key={number} className="relative rounded-[26px] border border-white/10 bg-white/[.055] p-6"><span className="font-mono text-xs font-bold text-[#a998e4]">{number}</span><h3 className="mt-9 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-[#aaa6b3]">{body}</p>{index < modules.length - 1 && <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[#9eece4] text-xs font-black text-[#17151f] lg:grid">→</span>}</article>)}</div><div className="mt-10 text-center"><Link href="/signup" className="vt-button bg-[#9eece4] text-[#17151f] shadow-[0_15px_35px_rgba(158,236,228,.14)]">Try the complete flow <span>↗</span></Link></div></div></section>

      <section className="vt-shell py-20 sm:py-28"><div className="relative overflow-hidden rounded-[38px] border border-white/50 bg-[linear-gradient(115deg,#7658da,#966ce8_48%,#78d8d1)] px-7 py-16 text-center text-white shadow-[0_35px_80px_rgba(105,81,183,.22)] sm:px-12 sm:py-24"><div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/20" /><div className="absolute -bottom-36 -right-16 h-80 w-80 rounded-full border border-white/20" /><div className="absolute left-1/2 top-0 h-32 w-3/5 -translate-x-1/2 rounded-full bg-white/15 blur-3xl" /><div className="relative"><span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[.16em] text-white/90 backdrop-blur">Free public beta</span><p className="mt-5 text-xs font-black uppercase tracking-[.16em] text-white/70">Your next role starts with one honest step</p><h2 className="vt-display mx-auto mt-5 max-w-4xl text-4xl leading-tight tracking-[-.04em] sm:text-6xl">Find the gap. Learn the skill. Show the proof.</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">Explore the full career-coaching workspace before connecting any paid AI service.</p><div className="mt-9 flex flex-wrap justify-center gap-3"><Link href="/signup" className="vt-button vt-cta-primary" style={{ color: "#5d45b6" }}>Start free <span aria-hidden="true">↗</span></Link><Link href="/pricing" className="vt-button vt-cta-secondary">See plans</Link></div><p className="mt-5 text-xs font-bold text-white/70">No credit card required · Demo mode included</p></div></div></section>

      <footer className="border-t border-[#17151f]/10 bg-white/60 py-9"><div className="vt-shell flex flex-col items-center justify-between gap-5 text-sm text-[#77737e] sm:flex-row"><Logo /><div className="flex flex-wrap justify-center gap-6"><Link href="/dashboard/teach" className="font-bold hover:text-[#6f52cf]">AI Tutor</Link><Link href="/pricing" className="font-bold hover:text-[#6f52cf]">Pricing</Link><Link href="/login" className="font-bold hover:text-[#6f52cf]">Sign in</Link></div><p>© 2026 CareerTutor AI</p></div></footer>
    </main>
  );
}
