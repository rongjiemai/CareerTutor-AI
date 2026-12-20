"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";

type Lesson = { lesson: string; example?: string; exercise: string; quiz: string[]; nextStep?: string };
type Slide = { eyebrow: string; title: string; body: string; bullets?: string[]; marker: string };
type SpeechResultEvent = { results: { 0: { 0: { transcript: string } } } };
type SpeechRecognitionLike = { lang: string; interimResults: boolean; onresult: ((event: SpeechResultEvent) => void) | null; onerror: (() => void) | null; onend: (() => void) | null; start: () => void };
type SpeechWindow = Window & typeof globalThis & { webkitSpeechRecognition?: new () => SpeechRecognitionLike; SpeechRecognition?: new () => SpeechRecognitionLike };

const suggestions = ["Teach me RAG systems", "Explain system design", "Help me learn PyTorch"];

function buildSlides(topic: string, lesson: Lesson): Slide[] {
  return [
    { eyebrow: "Live lesson · overview", title: topic, body: "We’ll learn the core idea, walk through a realistic example, and turn it into career evidence.", marker: "00" },
    { eyebrow: "Concept board", title: "Understand the idea", body: lesson.lesson, marker: "01" },
    { eyebrow: "Worked example", title: "See it in context", body: lesson.example || `Apply ${topic} to a small realistic project and explain each decision.`, marker: "02" },
    { eyebrow: "Practice studio", title: "Build the skill", body: lesson.exercise, marker: "03" },
    { eyebrow: "Knowledge check", title: "Check your understanding", body: "Answer each question out loud. Pause me whenever you want help.", bullets: lesson.quiz, marker: "04" },
    { eyebrow: "Lesson complete", title: "Your next move", body: lesson.nextStep || "Complete the exercise and add the result to your career roadmap.", marker: "✓" },
  ];
}

function narrationFor(slide: Slide) { return [slide.title, slide.body, ...(slide.bullets ?? [])].join(". "); }

function speak(text: string, language: string, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) { onEnd?.(); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;
  utterance.rate = 0.95;
  utterance.voice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase())) ?? null;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

function TutorAvatar({ speaking }: { speaking: boolean }) {
  return <div className="relative mx-auto h-48 w-48 sm:h-56 sm:w-56">
    <div className={`absolute inset-0 rounded-full border border-cyan-300/20 bg-cyan-300/[.05] ${speaking ? "animate-pulse" : ""}`} />
    <div className="absolute inset-4 rounded-full border border-dashed border-violet-300/25" />
    <div className="absolute left-1/2 top-8 h-24 w-20 -translate-x-1/2 rounded-[42%_42%_48%_48%] bg-gradient-to-b from-[#f1c7ad] to-[#d9a98d] shadow-xl">
      <div className="absolute -left-1 -right-1 -top-2 h-11 rounded-[50%_50%_35%_35%] bg-[#18223b]" />
      <div className="absolute left-3 right-3 top-10 flex justify-between"><span className="h-1.5 w-1.5 rounded-full bg-[#172036]" /><span className="h-1.5 w-1.5 rounded-full bg-[#172036]" /></div>
      <div className="absolute left-1/2 top-[58px] h-1 w-5 -translate-x-1/2 rounded-full bg-[#a96662]" />
      <div className="absolute left-1/2 top-9 h-7 w-12 -translate-x-1/2 rounded-lg border-2 border-cyan-200/60 after:absolute after:left-1/2 after:top-1/2 after:h-0.5 after:w-2 after:-translate-x-1/2 after:bg-cyan-200/60" />
    </div>
    <div className="absolute bottom-3 left-1/2 h-24 w-32 -translate-x-1/2 rounded-t-[46px] bg-gradient-to-b from-[#5665d8] to-[#293467]"><div className="absolute left-1/2 top-0 h-8 w-5 -translate-x-1/2 bg-[#d9aa8f]" /><div className="absolute left-1/2 top-10 h-7 w-14 -translate-x-1/2 rounded-lg border border-cyan-300/20 bg-[#10182e]"><span className="grid h-full place-items-center text-[8px] font-black text-cyan-300">CAREER AI</span></div></div>
    {speaking && <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-end gap-1 rounded-full border border-cyan-300/20 bg-[#0c1328] px-3 py-2"><span className="h-2 w-1 animate-pulse rounded bg-cyan-300" /><span className="h-4 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:120ms]" /><span className="h-3 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:240ms]" /><span className="h-5 w-1 animate-pulse rounded bg-cyan-300 [animation-delay:360ms]" /></div>}
  </div>;
}

export function VideoTutor() {
  const { t, speechLocale, locale } = useLanguage();
  const [prompt, setPrompt] = useState("");
  const [topic, setTopic] = useState("");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [narration, setNarration] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [listening, setListening] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const slides = useMemo(() => lesson ? buildSlides(topic, lesson) : [], [lesson, topic]);
  const slide = slides[current];

  useEffect(() => {
    if (!playing || !slide) return;
    const advance = () => current < slides.length - 1 ? setCurrent((value) => value + 1) : setPlaying(false);
    if (narration) speak(narrationFor(slide), speechLocale, advance);
    else {
      const timer = setTimeout(advance, Math.max(5_000, narrationFor(slide).split(/\s+/).length * 350));
      return () => clearTimeout(timer);
    }
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [current, narration, playing, slide, slides.length, speechLocale]);

  async function generate() {
    if (!prompt.trim()) return;
    setLoading(true); setError(""); setPlaying(false); setAnswer("");
    try {
      const response = await fetch("/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: `${prompt}. Respond in language code: ${locale}.` }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to create the tutor lesson.");
      if (!body.response || typeof body.response !== "object" || typeof body.response.lesson !== "string") throw new Error("The lesson format was incomplete. Please try again.");
      setLesson(body.response as Lesson); setTopic(prompt.trim().slice(0, 120)); setMode(body.mode === "demo" ? "demo" : "ai"); setCurrent(0);
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Unable to create the tutor lesson."); }
    finally { setLoading(false); }
  }

  async function askTutor() {
    if (!question.trim() || !slide) return;
    setAsking(true); setPlaying(false); setAnswer("");
    try {
      const response = await fetch("/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: `During a lesson about ${topic}, the student asks: ${question}. Give a short spoken explanation, not just the answer. Respond in language code: ${locale}.` }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to answer right now.");
      const reply = typeof body.response === "string" ? body.response : body.response?.lesson;
      const text = typeof reply === "string" ? reply : "Let's break that into a smaller step and connect it to the example on the board.";
      setAnswer(text); if (narration) speak(text, speechLocale); setQuestion("");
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

  return <div className="mt-8 space-y-6">
    <section className="card p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4"><label htmlFor="video-topic" className="text-sm font-extrabold">{t("teachWhat")}</label><span className="rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-black uppercase text-cyan-700">{t("freeBeta")}</span></div>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row"><input id="video-topic" value={prompt} onChange={(event) => setPrompt(event.target.value)} onKeyDown={(event) => event.key === "Enter" && generate()} placeholder={t("teachPlaceholder")} className="field flex-1" /><button type="button" onClick={generate} disabled={loading || !prompt.trim()} className="btn btn-primary shrink-0 disabled:opacity-50">{loading ? t("preparing") : t("startSession")}</button></div>
      <div className="mt-3 flex flex-wrap gap-2">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => setPrompt(suggestion)} className="rounded-full border border-[#dfe5ee] px-3 py-1.5 text-xs font-bold text-[#59657b] hover:border-[#5865f2] hover:text-[#5865f2]">{suggestion}</button>)}</div>
      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
    </section>

    <div ref={player} className="overflow-hidden rounded-[24px] border border-white/10 bg-[#080c1a] text-white shadow-[0_28px_80px_rgba(22,34,74,.22)]">
      {slide ? <>
        <div className="grid min-h-[470px] lg:grid-cols-[.36fr_.64fr]" aria-live="polite">
          <aside className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,.13),transparent_55%)] p-6 lg:border-b-0 lg:border-r">
            <div className="absolute inset-0 tech-grid opacity-25" />
            <div className="relative flex items-center justify-between"><span className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-300">{t("tutorOnline")}</span><span className="status-dot" /></div>
            <TutorAvatar speaking={playing || asking} />
            <div className="relative rounded-2xl border border-white/10 bg-white/[.05] p-4"><p className="text-xs leading-5 text-slate-300">{answer || t("askPlaceholder")}</p></div>
          </aside>
          <section className="relative bg-[#eef4ff] p-6 text-[#10182e] sm:p-10">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(88,101,242,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(88,101,242,.055)_1px,transparent_1px)] bg-[size:28px_28px]" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between"><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#5865f2]">{slide.eyebrow}</p><span className="font-mono text-xs font-bold text-[#8290aa]">BOARD {current + 1}/{slides.length}</span></div>
              <div className="my-auto py-10"><span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#10182e] font-mono text-sm font-black text-cyan-300">{slide.marker}</span><h2 className="mt-5 max-w-3xl text-3xl font-black tracking-[-.035em] sm:text-4xl">{slide.title}</h2><p className="mt-5 max-w-3xl text-base leading-7 text-[#42506a] sm:text-lg sm:leading-8">{slide.body}</p>{slide.bullets && <ul className="mt-6 grid gap-3">{slide.bullets.map((item,index)=><li key={item} className="flex gap-3 rounded-xl border border-[#d8e0f0] bg-white/70 p-3 text-sm"><span className="font-mono font-black text-[#5865f2]">0{index + 1}</span>{item}</li>)}</ul>}</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#d8e0f0]"><div className="h-full rounded-full bg-gradient-to-r from-[#5865f2] to-[#22d3ee] transition-all duration-500" style={{width:`${((current + 1) / slides.length) * 100}%`}} /></div>
            </div>
          </section>
        </div>
        <div className="border-t border-white/10 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex shrink-0 items-center gap-2"><button type="button" onClick={() => selectSlide(Math.max(0,current-1))} disabled={current === 0} aria-label="Previous lesson step" className="grid h-10 w-10 place-items-center rounded-xl bg-white/[.07] disabled:opacity-30">‹</button><button type="button" onClick={() => setPlaying((value) => !value)} className="min-w-28 rounded-xl bg-gradient-to-r from-cyan-300 to-violet-400 px-5 py-2.5 text-xs font-black text-[#07101c]">{playing ? t("pause") : current === slides.length - 1 ? t("replay") : t("play")}</button><button type="button" onClick={() => selectSlide(Math.min(slides.length-1,current+1))} disabled={current === slides.length - 1} aria-label="Next lesson step" className="grid h-10 w-10 place-items-center rounded-xl bg-white/[.07] disabled:opacity-30">›</button></div>
            <div className="flex min-w-0 flex-1 gap-2"><input value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => event.key === "Enter" && askTutor()} placeholder={t("askPlaceholder")} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[.06] px-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-300/40" /><button type="button" onClick={startListening} aria-label={t("voiceQuestion")} className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${listening ? "border-rose-300/40 bg-rose-300/15 text-rose-300" : "border-white/10 bg-white/[.06] text-cyan-300"}`}>{listening ? "●" : "◉"}</button><button type="button" onClick={askTutor} disabled={asking || !question.trim()} className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 text-xs font-black text-cyan-300 disabled:opacity-40">{asking ? t("thinking") : t("ask")}</button></div>
            <button type="button" onClick={() => setNarration((value) => !value)} className="shrink-0 rounded-lg px-3 py-2 text-xs font-bold text-slate-400 hover:bg-white/5">{narration ? t("voiceOn") : t("voiceOff")}</button>
          </div>
        </div>
      </> : <div className="grid min-h-[540px] place-items-center p-8 text-center"><div><div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-cyan-300/20 bg-cyan-300/[.06]"><span className="text-4xl">◉</span></div><h2 className="mt-6 text-2xl font-black">{t("tutorReady")}</h2><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">{t("tutorReadyBody")}</p></div></div>}
    </div>

    {slides.length > 0 && <section className="card p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-extrabold">{t("lessonPath")}</h2><p className="mt-1 text-xs text-[#64748b]">{t("jumpStep")}</p></div>{mode && <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${mode === "demo" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>{mode === "demo" ? t("freeBeta") : "AI"}</span>}</div><ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{slides.map((item,index)=><li key={`${item.title}-${index}`}><button type="button" onClick={() => selectSlide(index)} aria-current={current === index ? "step" : undefined} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${current === index ? "border-[#5865f2]/30 bg-[#eef0ff] text-[#4050cf]" : "border-[#e3e8f2] hover:bg-[#f7f9fd]"}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white font-mono text-xs font-black shadow-sm">{item.marker}</span><span className="min-w-0"><strong className="block truncate text-sm">{item.title}</strong><span className="block truncate text-xs text-[#7b879c]">{item.eyebrow}</span></span></button></li>)}</ol></section>}
  </div>;
}
