"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { defaultTutorPreferences, loadTutorPreferences, type TutorCharacter, type TutorPreferences } from "@/lib/tutor-preferences";

type Lesson = { lesson: string; example?: string; exercise: string; quiz: string[]; nextStep?: string };
type Scene = "opening" | "concept" | "example" | "practice" | "quiz" | "complete";
type Slide = { eyebrow: string; title: string; body: string; bullets?: string[]; marker: string; scene: Scene };
type SpeechResultEvent = { results: { 0: { 0: { transcript: string } } } };
type SpeechRecognitionLike = { lang: string; interimResults: boolean; onresult: ((event: SpeechResultEvent) => void) | null; onerror: (() => void) | null; onend: (() => void) | null; start: () => void };
type SpeechWindow = Window & typeof globalThis & { webkitSpeechRecognition?: new () => SpeechRecognitionLike; SpeechRecognition?: new () => SpeechRecognitionLike };

const suggestions = ["Teach me RAG systems", "Explain product analytics", "Practice system design", "Help me learn PyTorch"];

function createPreviewLesson(topic: string): Lesson {
  return {
    lesson: `${topic} becomes easier when you separate it into three parts: the information you start with, the decisions or transformations you make, and the outcome you can verify. Connect each part to a real task from the role you want.`,
    example: `Imagine you need to demonstrate ${topic} in a portfolio project. Start with a small realistic problem, explain one important decision, and show a measurable or observable result.`,
    exercise: `Create a 30–60 minute mini-project about ${topic}. Document the goal, your approach, one tradeoff, and evidence that the result works.`,
    quiz: [`How would you explain ${topic} to a non-technical teammate?`, "What is one important decision or tradeoff?", "What evidence would prove you can apply this skill?"],
    nextStep: `Complete the mini-project, then turn the result into one evidence-based resume bullet for ${topic}.`,
  };
}

function buildSlides(topic: string, lesson: Lesson): Slide[] {
  return [
    { eyebrow: "Your animated lesson", title: topic, body: "First understand the idea, then see it work, practice it, and turn it into career evidence.", marker: "00", scene: "opening" },
    { eyebrow: "Core concept", title: "Build the mental model", body: lesson.lesson, marker: "01", scene: "concept" },
    { eyebrow: "Worked example", title: "Watch the idea in action", body: lesson.example || `Apply ${topic} to a realistic project and explain each decision.`, marker: "02", scene: "example" },
    { eyebrow: "Guided practice", title: "Now build it yourself", body: lesson.exercise, marker: "03", scene: "practice" },
    { eyebrow: "Knowledge check", title: "Can you explain it back?", body: "Answer out loud or pause the lesson to ask for help.", bullets: lesson.quiz, marker: "04", scene: "quiz" },
    { eyebrow: "Lesson complete", title: "Turn the skill into proof", body: lesson.nextStep || "Complete the exercise and add the result to your career roadmap.", marker: "✓", scene: "complete" },
  ];
}

function narrationFor(slide: Slide) {
  return [slide.title, slide.body, ...(slide.bullets ?? [])].join(". ");
}

function speak(text: string, language: string, preferences: TutorPreferences, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) { onEnd?.(); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;
  utterance.rate = preferences.rate;
  utterance.pitch = preferences.pitch;
  const voices = window.speechSynthesis.getVoices();
  const languageVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase()));
  const characterVoiceIndex = { nova: 0, atlas: 1, mira: 2, echo: 3 }[preferences.character];
  utterance.voice = voices.find((voice) => voice.voiceURI === preferences.voiceURI) ?? languageVoices[characterVoiceIndex % Math.max(languageVoices.length, 1)] ?? null;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

function CharacterPortrait({ character, speaking }: { character: TutorCharacter; speaking: boolean }) {
  const palette = {
    nova: { skin: "#d99a78", hair: "#20223b", shirt: "#6f58d5", label: "NOVA" },
    atlas: { skin: "#9a6249", hair: "#241c1a", shirt: "#23756f", label: "ATLAS" },
    mira: { skin: "#e6ad89", hair: "#672b51", shirt: "#b45ed2", label: "MIRA" },
    echo: { skin: "#79d4dc", hair: "#154e61", shirt: "#1b8398", label: "ECHO" },
  }[character];
  return <div className={`relative h-28 w-24 ${speaking ? "career-avatar-speaking" : "career-guide-float"}`} aria-label={`${palette.label} tutor`}>
    <div className="absolute left-1/2 top-1 h-16 w-14 -translate-x-1/2 rounded-[48%_48%_43%_43%] shadow-lg" style={{ background: palette.skin }}>
      <div className="absolute -left-1 -right-1 -top-2 h-8 rounded-[52%_52%_28%_28%]" style={{ background: palette.hair }} />
      <span className="career-blink absolute left-3 top-8 h-1.5 w-1.5 rounded-full bg-[#252137]" /><span className="career-blink absolute right-3 top-8 h-1.5 w-1.5 rounded-full bg-[#252137]" />
      <span className={`absolute left-1/2 top-12 -translate-x-1/2 rounded-full bg-[#884b56] ${speaking ? "career-talk h-2.5 w-3.5" : "h-1 w-4"}`} />
    </div>
    <div className="absolute bottom-0 left-1/2 h-14 w-20 -translate-x-1/2 rounded-t-[28px] shadow-lg" style={{ background: palette.shirt }}><span className="absolute left-1/2 top-6 -translate-x-1/2 text-[7px] font-black tracking-[.12em] text-white">{palette.label}</span></div>
  </div>;
}

function SceneVisual({ slide, topic }: { slide: Slide; topic: string }) {
  if (slide.scene === "opening") return <div className="vt-scene-opening relative flex h-full items-center justify-center">
    <div className="vt-orbit vt-orbit-one" /><div className="vt-orbit vt-orbit-two" />
    <div className="relative grid h-48 w-48 place-items-center rounded-full border border-white/70 bg-white/55 text-center shadow-[0_30px_70px_rgba(85,66,150,.18)] backdrop-blur-xl sm:h-60 sm:w-60"><div><span className="text-[10px] font-black uppercase tracking-[.18em] text-[#7659d3]">Lesson topic</span><b className="mt-3 block px-5 text-xl leading-tight text-[#1b1824] sm:text-2xl">{topic}</b></div></div>
    {["Understand", "Apply", "Practice", "Prove"].map((item, index) => <span key={item} className={`vt-floating-chip vt-chip-${index + 1}`}>{item}</span>)}
  </div>;

  if (slide.scene === "concept") return <div className="flex h-full flex-col items-center justify-center"><div className="grid w-full max-w-2xl grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 text-center"><div className="vt-flow-node"><span>01</span><b>Input</b><small>Question or goal</small></div><span className="vt-flow-arrow">→</span><div className="vt-flow-node vt-flow-node-active"><span>02</span><b>Process</b><small>Reason and connect</small></div><span className="vt-flow-arrow [animation-delay:350ms]">→</span><div className="vt-flow-node"><span>03</span><b>Outcome</b><small>Skill and evidence</small></div></div><div className="mt-8 h-1.5 w-full max-w-2xl overflow-hidden rounded-full bg-[#d8d1e8]"><div className="vt-progress-scan h-full w-1/2 rounded-full bg-gradient-to-r from-[#7257d3] to-[#45bdb1]" /></div></div>;

  if (slide.scene === "example") return <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-[24px] border border-white/90 bg-white/72 shadow-[0_24px_55px_rgba(55,49,86,.13)] backdrop-blur-xl"><div className="flex items-center justify-between border-b border-[#ddd8e8] px-5 py-3"><div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#ff8d8d]" /><span className="h-2.5 w-2.5 rounded-full bg-[#f6cb67]" /><span className="h-2.5 w-2.5 rounded-full bg-[#73d2b7]" /></div><span className="text-[9px] font-black uppercase tracking-[.15em] text-[#7c7689]">Live example</span></div><div className="grid gap-4 p-5 sm:grid-cols-[1fr_.8fr]"><div className="space-y-3"><span className="block h-3 w-3/4 rounded-full bg-[#c9c0ef]" /><span className="block h-3 w-full rounded-full bg-[#e5e1ed]" /><span className="block h-3 w-5/6 rounded-full bg-[#e5e1ed]" /><div className="mt-5 rounded-xl bg-[#211e2d] p-4 font-mono text-[10px] leading-5 text-[#b9f1e9]"><span className="text-[#a996ee]">career</span>.learn(topic)<br /><span className="text-[#a996ee]">career</span>.build(evidence)<br /><span className="text-white">return</span> next_role</div></div><div className="flex items-end justify-center gap-3 rounded-2xl bg-[#f1eef8] p-4">{[42,68,88].map((height,index)=><div key={height} className="flex flex-col items-center gap-2"><span className="vt-chart-bar w-9 rounded-t-lg bg-gradient-to-t from-[#7155ce] to-[#75d5ca]" style={{ height, animationDelay: `${index * 180}ms` }} /><small className="text-[9px] font-bold text-[#777182]">Step {index + 1}</small></div>)}</div></div></div>;

  if (slide.scene === "practice") return <div className="mx-auto grid w-full max-w-2xl gap-3">{["Define the smallest useful outcome", "Build one working example", "Document the decision and result"].map((item,index)=><div key={item} className="vt-practice-card flex items-center gap-4 rounded-2xl border border-white bg-white/75 p-4 shadow-lg backdrop-blur" style={{ animationDelay: `${index * 160}ms` }}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#7659d4] text-sm font-black text-white">{index + 1}</span><b className="text-sm text-[#302c3a] sm:text-base">{item}</b><span className="ms-auto text-[#43a99e]">○</span></div>)}</div>;

  if (slide.scene === "quiz") return <div className="mx-auto grid w-full max-w-3xl gap-3 sm:grid-cols-2">{(slide.bullets ?? []).map((item,index)=><div key={item} className="vt-quiz-card min-h-28 rounded-[20px] border border-white bg-white/75 p-5 shadow-lg backdrop-blur" style={{ animationDelay: `${index * 140}ms` }}><span className="text-[10px] font-black uppercase tracking-[.15em] text-[#795fd3]">Question {index + 1}</span><p className="mt-3 text-sm font-bold leading-6 text-[#3f3a49]">{item}</p></div>)}</div>;

  return <div className="flex h-full flex-col items-center justify-center text-center"><div className="vt-success-ring grid h-32 w-32 place-items-center rounded-full border-[10px] border-white/65 bg-[#65cfc3] text-5xl font-black text-white shadow-[0_25px_65px_rgba(62,174,162,.3)]">✓</div><div className="mt-8 flex flex-wrap justify-center gap-2"><span className="rounded-full bg-white/75 px-4 py-2 text-xs font-black text-[#4d465a] shadow-sm">Skill learned</span><span className="rounded-full bg-white/75 px-4 py-2 text-xs font-black text-[#4d465a] shadow-sm">Practice ready</span><span className="rounded-full bg-white/75 px-4 py-2 text-xs font-black text-[#4d465a] shadow-sm">Evidence next</span></div></div>;
}

export function VideoTutor({ publicDemo = false }: { publicDemo?: boolean }) {
  const { t, speechLocale, locale } = useLanguage();
  const [prompt, setPrompt] = useState("");
  const [topic, setTopic] = useState("");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [narration, setNarration] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [listening, setListening] = useState(false);
  const [preferences, setPreferences] = useState<TutorPreferences>(defaultTutorPreferences);
  const player = useRef<HTMLDivElement>(null);
  const slides = useMemo(() => lesson ? buildSlides(topic, lesson) : [], [lesson, topic]);
  const slide = slides[current];
  const progress = slides.length ? ((current + 1) / slides.length) * 100 : 0;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setPreferences(loadTutorPreferences()));
    const sync = (event: Event) => setPreferences((event as CustomEvent<TutorPreferences>).detail);
    window.addEventListener("career-tutor-preferences", sync);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("career-tutor-preferences", sync); };
  }, []);

  useEffect(() => {
    if (!playing || !slide) return;
    const advance = () => current < slides.length - 1 ? setCurrent((value) => value + 1) : setPlaying(false);
    if (narration) speak(narrationFor(slide), speechLocale, preferences, advance);
    else {
      const timer = window.setTimeout(advance, Math.max(5_000, narrationFor(slide).split(/\s+/).length * 350));
      return () => window.clearTimeout(timer);
    }
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [current, narration, playing, preferences, slide, slides.length, speechLocale]);

  async function generate() {
    if (!prompt.trim()) return;
    setLoading(true); setError(""); setPlaying(false); setAnswer("");
    try {
      if (publicDemo) {
        await new Promise((resolve) => window.setTimeout(resolve, 900));
        const previewTopic = prompt.trim().slice(0, 120);
        setLesson(createPreviewLesson(previewTopic)); setTopic(previewTopic); setMode("demo"); setCurrent(0); setPlaying(true);
        return;
      }
      const response = await fetch("/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: `${prompt}. Respond in language code: ${locale}.` }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to create the tutor lesson.");
      if (!body.response || typeof body.response !== "object" || typeof body.response.lesson !== "string") throw new Error("The lesson format was incomplete. Please try again.");
      setLesson(body.response as Lesson); setTopic(prompt.trim().slice(0, 120)); setMode(body.mode === "demo" ? "demo" : "ai"); setCurrent(0); setPlaying(true);
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Unable to create the tutor lesson."); }
    finally { setLoading(false); }
  }

  async function askTutor() {
    if (!question.trim() || !slide) return;
    setAsking(true); setPlaying(false); setAnswer("");
    try {
      if (publicDemo) {
        await new Promise((resolve) => window.setTimeout(resolve, 500));
        const previewAnswer = `Connect your question to the current scene: identify what goes in, what decision you make, and what result would count as evidence. In the full AI version, I’ll answer using your resume and target job.`;
        setAnswer(previewAnswer); if (narration) speak(previewAnswer, speechLocale, preferences); setQuestion("");
        return;
      }
      const response = await fetch("/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: `During a lesson about ${topic}, the student asks: ${question}. Give a short spoken explanation, not just the answer. Respond in language code: ${locale}.` }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to answer right now.");
      const reply = typeof body.response === "string" ? body.response : body.response?.lesson;
      const text = typeof reply === "string" ? reply : "Let’s break that into a smaller step and connect it to the example on screen.";
      setAnswer(text); if (narration) speak(text, speechLocale, preferences); setQuestion("");
    } catch (caught) { setAnswer(caught instanceof Error ? caught.message : "Unable to answer right now."); }
    finally { setAsking(false); }
  }

  function startListening() {
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!Recognition) { setAnswer("Voice input is not supported in this browser. Type your question instead."); return; }
    const recognition = new Recognition();
    recognition.lang = speechLocale; recognition.interimResults = false; setListening(true);
    recognition.onresult = (event) => setQuestion(event.results[0][0].transcript);
    recognition.onerror = () => setListening(false); recognition.onend = () => setListening(false); recognition.start();
  }

  function selectSlide(index: number) { setPlaying(false); setAnswer(""); setCurrent(index); }
  function togglePlay() {
    if (playing) { setPlaying(false); return; }
    if (current === slides.length - 1) setCurrent(0);
    setPlaying(true);
  }
  async function fullScreen() {
    if (!player.current) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await player.current.requestFullscreen();
  }

  const busy = playing || asking;
  return <div className="mt-7 space-y-5">
    <section ref={player} className="vtutor-player relative overflow-hidden rounded-[30px] border border-white/80 bg-[#17151f] shadow-[0_32px_90px_rgba(65,50,111,.2)]">
      <header className="relative z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#181620]/95 px-4 text-white sm:px-6">
        <div className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#8263e4] to-[#62d3c8] text-[9px] font-black">CT</span><div><p className="text-[10px] font-black uppercase tracking-[.15em] text-white/55">CareerTutor Studio</p><p className="max-w-[180px] truncate text-xs font-bold sm:max-w-md">{topic || "Create an animated career lesson"}</p></div></div>
        <div className="flex items-center gap-2"><span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[.06] px-3 py-1.5 text-[9px] font-black uppercase tracking-[.12em] text-[#9eece4] sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#75dfd4]" /> Tutor live</span>{lesson && <button type="button" onClick={() => { setLesson(null); setPlaying(false); setPrompt(""); }} className="rounded-full px-3 py-1.5 text-[10px] font-bold text-white/60 hover:bg-white/10 hover:text-white">New lesson</button>}</div>
      </header>

      {!lesson ? <div className="relative flex min-h-[610px] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_48%,#e7ddff_0%,#dff7f4_34%,#f3f0f8_72%)] px-5 py-14 text-center sm:px-10">
        <div className="vt-video-grid absolute inset-0 opacity-60" /><div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#a88af4]/20 blur-3xl" /><div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#76d9d0]/25 blur-3xl" />
        {loading ? <div className="relative"><div className="vt-render-loader mx-auto grid h-24 w-24 place-items-center rounded-full border border-white/90 bg-white/65 shadow-2xl"><span className="text-2xl text-[#7558d4]">✦</span></div><h2 className="mt-7 text-3xl font-black tracking-[-.04em] text-[#1c1925]">Building your lesson…</h2><div className="mt-5 flex flex-wrap justify-center gap-2 text-[10px] font-black uppercase tracking-[.12em] text-[#706a79]"><span className="rounded-full bg-white/70 px-3 py-2">Writing script</span><span className="rounded-full bg-white/70 px-3 py-2">Planning scenes</span><span className="rounded-full bg-white/70 px-3 py-2">Preparing voice</span></div></div> : <div className="relative w-full max-w-3xl"><span className="inline-flex rounded-full border border-[#7259cf]/15 bg-white/70 px-4 py-2 text-[10px] font-black uppercase tracking-[.15em] text-[#7156d0] shadow-sm">Question → animated lesson</span><h2 className="mt-6 text-4xl font-black tracking-[-.05em] text-[#17151f] sm:text-6xl">What do you want<br />to understand?</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-[#65606e]">Ask about a missing skill, a difficult interview concept, or something in your roadmap. CareerTutor will create a narrated visual lesson for you.</p><div className="mt-8 flex flex-wrap justify-center gap-2">{suggestions.map((suggestion)=><button key={suggestion} type="button" onClick={() => setPrompt(suggestion)} className="rounded-full border border-white bg-white/70 px-4 py-2 text-xs font-extrabold text-[#4c4656] shadow-sm transition hover:-translate-y-0.5 hover:border-[#8067d8] hover:text-[#6b50c8]">{suggestion}</button>)}</div>
          <div className="mx-auto mt-9 flex max-w-2xl items-center gap-2 rounded-[22px] border border-white bg-white/88 p-2 shadow-[0_22px_55px_rgba(73,58,120,.16)] backdrop-blur-xl"><button type="button" onClick={startListening} aria-label={t("voiceQuestion")} className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${listening ? "bg-rose-100 text-rose-600" : "bg-[#eee8ff] text-[#6c51cd]"}`}>{listening ? "●" : "◉"}</button><input id="video-topic" value={prompt} onChange={(event)=>setPrompt(event.target.value)} onKeyDown={(event)=>event.key === "Enter" && generate()} placeholder="Ask any career or technical question…" className="min-w-0 flex-1 bg-transparent px-2 text-sm text-[#1c1925] outline-none placeholder:text-[#96909f]" /><button type="button" onClick={generate} disabled={!prompt.trim()} className="h-12 shrink-0 rounded-2xl bg-[#17151f] px-4 text-xs font-black text-white shadow-lg disabled:opacity-35"><span className="sm:hidden">Create ↗</span><span className="hidden sm:inline">Create lesson ↗</span></button></div>{error && <p role="alert" className="mx-auto mt-4 max-w-2xl rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}</div>}
      </div> : <div className="relative min-h-[610px] overflow-hidden bg-[linear-gradient(135deg,#eee8ff_0%,#e7f9f7_50%,#f8f3eb_100%)]">
        <div className="vt-video-grid absolute inset-0 opacity-45" />
        <div className="relative grid min-h-[610px] grid-rows-[1fr_auto]">
          <div className="grid min-h-0 gap-4 p-5 pb-2 sm:p-8 sm:pb-3 lg:grid-cols-[minmax(0,.88fr)_minmax(360px,1.12fr)] lg:items-center">
            <div className="relative z-10"><div className="flex items-center gap-2"><span className="rounded-full bg-[#17151f] px-3 py-1.5 text-[9px] font-black uppercase tracking-[.14em] text-white">{slide.eyebrow}</span>{mode && <span className="rounded-full bg-white/75 px-3 py-1.5 text-[9px] font-black uppercase tracking-[.14em] text-[#7055cc]">{mode === "demo" ? "Free demo" : "AI generated"}</span>}</div><span className="mt-8 grid h-11 w-11 place-items-center rounded-2xl bg-white/75 font-mono text-xs font-black text-[#7055cc] shadow-sm">{slide.marker}</span><h2 className="mt-5 max-w-2xl text-3xl font-black leading-[1.05] tracking-[-.045em] text-[#191620] sm:text-5xl">{slide.title}</h2>{captions && <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5c5665] sm:text-base">{slide.body}</p>}</div>
            <div key={`${slide.scene}-${current}`} className="relative z-10 min-h-[300px] lg:min-h-[420px]"><SceneVisual slide={slide} topic={topic} /></div>
          </div>

          <div className="relative z-20 p-4 pt-2 sm:px-7 sm:pb-6"><div className="h-1 overflow-hidden rounded-full bg-[#cfc8dc]"><div className="h-full rounded-full bg-gradient-to-r from-[#7759d5] to-[#4ac4b8] transition-[width] duration-500" style={{ width: `${progress}%` }} /></div><div className="mt-3 flex items-center gap-2 rounded-[20px] border border-white bg-white/82 p-2 shadow-[0_18px_45px_rgba(70,58,104,.14)] backdrop-blur-xl"><button type="button" onClick={()=>selectSlide(Math.max(0,current-1))} disabled={current===0} aria-label="Previous lesson scene" className="grid h-10 w-10 place-items-center rounded-xl text-lg text-[#514a5c] hover:bg-[#eee9f7] disabled:opacity-25">‹</button><button type="button" onClick={togglePlay} aria-label={playing ? "Pause lesson" : "Play lesson"} className="grid h-11 w-11 place-items-center rounded-2xl bg-[#17151f] text-xs font-black text-white shadow-lg">{playing ? "Ⅱ" : "▶"}</button><button type="button" onClick={()=>selectSlide(Math.min(slides.length-1,current+1))} disabled={current===slides.length-1} aria-label="Next lesson scene" className="grid h-10 w-10 place-items-center rounded-xl text-lg text-[#514a5c] hover:bg-[#eee9f7] disabled:opacity-25">›</button><span className="ms-1 hidden text-xs font-black text-[#443e4c] sm:block">Scene {current + 1} of {slides.length}</span><div className="ms-auto flex items-center gap-1"><button type="button" onClick={()=>setNarration((value)=>!value)} aria-pressed={narration} className={`rounded-xl px-3 py-2 text-[10px] font-black ${narration ? "bg-[#eee8ff] text-[#654bc2]" : "text-[#77717e] hover:bg-[#f1eef5]"}`}>{narration ? "Sound on" : "Sound off"}</button><button type="button" onClick={()=>setCaptions((value)=>!value)} aria-pressed={captions} className={`hidden rounded-xl px-3 py-2 text-[10px] font-black sm:block ${captions ? "bg-[#e3f6f3] text-[#258d82]" : "text-[#77717e] hover:bg-[#f1eef5]"}`}>CC</button><button type="button" onClick={fullScreen} aria-label="Full screen" className="grid h-9 w-9 place-items-center rounded-xl text-[#66606d] hover:bg-[#f1eef5]">⛶</button></div></div></div>
        </div>

        <div className="absolute bottom-[92px] right-5 z-30 hidden rounded-[22px] border border-white/90 bg-white/75 p-2 shadow-xl backdrop-blur-xl sm:block"><CharacterPortrait character={preferences.character} speaking={busy} /></div>
        {answer && <div className="absolute bottom-[92px] left-5 right-5 z-40 max-w-2xl rounded-[22px] border border-white bg-[#17151f]/92 p-5 text-white shadow-2xl backdrop-blur-xl sm:left-8"><div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#8a70e6] text-xs">✦</span><div><p className="text-[10px] font-black uppercase tracking-[.14em] text-[#a99ce0]">Tutor response</p><p className="mt-2 text-sm leading-6 text-white/80">{answer}</p></div><button type="button" aria-label="Close answer" onClick={()=>setAnswer("")} className="ms-auto text-white/50 hover:text-white">×</button></div></div>}
      </div>}
    </section>

    {lesson && <section className="career-glass rounded-[26px] p-3 sm:p-4"><div className="flex items-center gap-2 rounded-[20px] border border-white bg-white/75 p-2 shadow-sm"><button type="button" onClick={startListening} aria-label={t("voiceQuestion")} className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${listening ? "bg-rose-100 text-rose-600" : "bg-[#eee8ff] text-[#684ecd]"}`}>{listening ? "●" : "◉"}</button><input value={question} onChange={(event)=>setQuestion(event.target.value)} onKeyDown={(event)=>event.key === "Enter" && askTutor()} placeholder="Interrupt the lesson and ask a question…" className="min-w-0 flex-1 bg-transparent px-2 text-sm text-[#1d2432] outline-none placeholder:text-[#9198a5]" /><button type="button" onClick={askTutor} disabled={asking || !question.trim()} className="h-11 rounded-2xl bg-[#2aa8df] px-5 text-xs font-black text-white disabled:opacity-35">{asking ? "Thinking…" : "Ask tutor ↗"}</button></div>{error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}</section>}

    {slides.length > 0 && <section className="career-glass rounded-[26px] p-5 sm:p-6"><div className="flex items-end justify-between gap-5"><div><p className="text-[10px] font-black uppercase tracking-[.14em] text-[#6f56ca]">Generated lesson</p><h2 className="mt-1 font-extrabold">Scene timeline</h2></div><p className="hidden text-xs text-[#788397] sm:block">Select any scene to replay it</p></div><ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{slides.map((item,index)=><li key={`${item.title}-${index}`}><button type="button" onClick={()=>selectSlide(index)} aria-current={current===index ? "step" : undefined} className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${current===index ? "border-[#785ed4]/35 bg-[#eee9ff] text-[#674cc6]" : "border-white bg-white/60 hover:bg-white"}`}><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white font-mono text-xs font-black shadow-sm">{item.marker}</span><span className="min-w-0"><strong className="block truncate text-sm">{item.title}</strong><span className="block truncate text-xs text-[#7b879c]">{item.eyebrow}</span></span>{current===index && playing && <span className="ms-auto h-2 w-2 animate-pulse rounded-full bg-[#6650c5]" />}</button></li>)}</ol></section>}
    <p className="text-center text-[11px] font-semibold text-[#748196]">CareerTutor uses AI and can make mistakes. Check important information.</p>
  </div>;
}
