"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { defaultTutorPreferences, loadTutorPreferences, type TutorCharacter, type TutorMotion, type TutorPreferences } from "@/lib/tutor-preferences";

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

function speak(text: string, language: string, preferences: TutorPreferences, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) { onEnd?.(); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;
  utterance.rate = preferences.rate;
  utterance.pitch = preferences.pitch;
  const languageVoices = window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase()));
  const characterVoiceIndex = { nova: 0, atlas: 1, mira: 2, echo: 3 }[preferences.character];
  utterance.voice = window.speechSynthesis.getVoices().find((voice) => voice.voiceURI === preferences.voiceURI)
    ?? languageVoices[characterVoiceIndex % Math.max(languageVoices.length, 1)]
    ?? null;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

function TutorAvatar({ speaking, motion, character }: { speaking: boolean; motion: TutorMotion; character: TutorCharacter }) {
  const style = {
    nova: { skin: "from-[#e2ad8d] to-[#bd7f64]", hair: "#172238", outfit: "from-white to-[#dceaf3]", label: "NOVA" },
    atlas: { skin: "from-[#a66e51] to-[#744533]", hair: "#241c1a", outfit: "from-[#63c7b2] to-[#215f70]", label: "ATLAS" },
    mira: { skin: "from-[#f1c5a5] to-[#d99a78]", hair: "#6f2e55", outfit: "from-[#fb8bb8] to-[#8b5cf6]", label: "MIRA" },
    echo: { skin: "from-[#baf5f7] to-[#62c9d4]", hair: "#164e63", outfit: "from-[#22d3ee] to-[#334155]", label: "ECHO" },
  }[character];
  return <div className={`relative mx-auto h-[310px] w-[230px] ${speaking ? "career-avatar-speaking" : `tutor-motion-${motion}`}`}>
    <div className="absolute inset-x-5 bottom-2 h-6 rounded-full bg-[#1688bd]/20 blur-xl" />
    <div className={`absolute left-1/2 top-6 h-40 w-36 -translate-x-1/2 rounded-[48%_48%_44%_44%] bg-gradient-to-b ${style.skin} shadow-[0_22px_45px_rgba(58,44,38,.2)]`}>
      <div className={`absolute -left-3 -right-3 -top-6 h-24 ${character === "atlas" ? "rounded-t-[42%] rounded-b-2xl" : character === "mira" ? "rounded-[50%_50%_28%_28%]" : "rounded-[50%_50%_34%_34%]"}`} style={{ background: style.hair }} />
      <span className="career-blink absolute left-5 top-[70px] h-2 w-3 rounded-full bg-[#172238]" /><span className="career-blink absolute right-5 top-[70px] h-2 w-3 rounded-full bg-[#172238]" />
      <span className={`absolute left-1/2 top-[113px] -translate-x-1/2 rounded-full bg-[#8d4f4f] transition-all ${speaking ? "h-3 w-5 career-talk" : "h-1.5 w-9"}`} />
      {character === "echo" && <span className="absolute inset-2 rounded-[44%] border border-white/70 shadow-[0_0_22px_rgba(255,255,255,.75)]" />}
    </div>
    <div className={`absolute bottom-0 left-1/2 h-40 w-52 -translate-x-1/2 rounded-t-[72px] bg-gradient-to-b ${style.outfit} shadow-[0_22px_45px_rgba(44,70,91,.18)]`}><div className={`absolute left-1/2 top-0 h-11 w-9 -translate-x-1/2 bg-gradient-to-b ${style.skin}`} /><div className="absolute left-1/2 top-16 -translate-x-1/2 rounded-full bg-white/85 px-4 py-2 text-[9px] font-black tracking-[.16em] text-[#17304a]">{style.label}</div></div>
    {character === "echo" && <div className="absolute inset-0 rounded-full border border-dashed border-cyan-100/80" />}
    {speaking && <div className="absolute -bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-end gap-1 rounded-full border border-white bg-white/90 px-4 py-2 shadow-lg"><span className="career-wave h-2 w-1 rounded bg-[#2aa8df]" /><span className="career-wave h-5 w-1 rounded bg-[#2aa8df] [animation-delay:120ms]" /><span className="career-wave h-3 w-1 rounded bg-[#2aa8df] [animation-delay:240ms]" /><span className="career-wave h-6 w-1 rounded bg-[#2aa8df] [animation-delay:360ms]" /></div>}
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
  const [preferences, setPreferences] = useState<TutorPreferences>(defaultTutorPreferences);
  const player = useRef<HTMLDivElement>(null);
  const slides = useMemo(() => lesson ? buildSlides(topic, lesson) : [], [lesson, topic]);
  const slide = slides[current];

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
      const timer = setTimeout(advance, Math.max(5_000, narrationFor(slide).split(/\s+/).length * 350));
      return () => clearTimeout(timer);
    }
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [current, narration, playing, preferences, slide, slides.length, speechLocale]);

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

  const busy = playing || asking;
  return <div className="mt-7 space-y-5">
    <section ref={player} className="career-glass overflow-hidden rounded-[32px]">
      <div className="grid min-h-[610px] xl:grid-cols-[minmax(0,1fr)_330px]">
        <section className="relative flex min-w-0 flex-col p-5 sm:p-8">
          <div className="absolute inset-0 career-grid-soft opacity-30" />
          <div className="relative flex items-center justify-between gap-4"><div><span className="rounded-full bg-[#2aa8df] px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] text-white">{slide ? slide.eyebrow : "Interactive career lesson"}</span>{mode && <span className="ms-2 rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-black uppercase text-[#1688bd]">{mode === "demo" ? t("freeBeta") : "AI"}</span>}</div><span className="text-xs font-black text-[#718096]">{slide ? `${current + 1} / ${slides.length}` : t("tutorOnline")}</span></div>

          {slide ? <div className="relative my-auto py-10" aria-live="polite"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#dff2fa] font-black text-[#1688bd]">{slide.marker}</span><h2 className="mt-6 max-w-3xl text-3xl font-black tracking-[-.04em] text-[#0e1a30] sm:text-5xl">{slide.title}</h2><p className="mt-5 max-w-3xl text-base leading-8 text-[#52647b] sm:text-lg">{slide.body}</p>{slide.bullets && <ul className="mt-7 grid gap-3 sm:grid-cols-2">{slide.bullets.map((item,index)=><li key={item} className="flex gap-3 rounded-2xl border border-white bg-white/70 p-4 text-sm text-[#40516a] shadow-sm"><span className="font-black text-[#2aa8df]">0{index + 1}</span>{item}</li>)}</ul>}</div> : <div className="relative my-auto py-10"><p className="text-sm font-black uppercase tracking-[.14em] text-[#2aa8df]">Choose a topic</p><h2 className="mt-3 max-w-3xl text-4xl font-black tracking-[-.045em] text-[#0e1a30] sm:text-6xl">Learn a career skill with Nova</h2><p className="mt-5 max-w-2xl text-base leading-7 text-[#596c83] sm:text-lg">{t("tutorReadyBody")}</p><div className="mt-7 flex flex-wrap gap-2">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => setPrompt(suggestion)} className="rounded-full border border-[#b8cbd9] bg-white/70 px-4 py-2 text-xs font-extrabold text-[#42566e] transition hover:border-[#2aa8df] hover:text-[#1688bd]">{suggestion}</button>)}</div></div>}

          <div className="relative mt-auto">
            {slide && <div className="mb-4 flex items-center gap-2"><button type="button" onClick={() => selectSlide(Math.max(0,current-1))} disabled={current === 0} aria-label="Previous lesson step" className="grid h-10 w-10 place-items-center rounded-full border border-[#bfd0dc] bg-white/70 text-lg disabled:opacity-30">‹</button><button type="button" onClick={() => setPlaying((value) => !value)} className="rounded-full bg-[#2aa8df] px-6 py-2.5 text-xs font-black text-white shadow-[0_10px_25px_rgba(42,168,223,.25)]">{playing ? t("pause") : current === slides.length - 1 ? t("replay") : t("play")}</button><button type="button" onClick={() => selectSlide(Math.min(slides.length-1,current+1))} disabled={current === slides.length - 1} aria-label="Next lesson step" className="grid h-10 w-10 place-items-center rounded-full border border-[#bfd0dc] bg-white/70 text-lg disabled:opacity-30">›</button><button type="button" onClick={() => setNarration((value) => !value)} className="ms-auto rounded-full px-3 py-2 text-xs font-bold text-[#607188] hover:bg-white/70">{narration ? t("voiceOn") : t("voiceOff")}</button></div>}
            <div className="flex items-center gap-2 rounded-[22px] border border-white bg-white/85 p-2 shadow-[0_18px_45px_rgba(67,78,92,.14)] backdrop-blur-xl"><button type="button" onClick={startListening} aria-label={t("voiceQuestion")} className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${listening ? "bg-rose-100 text-rose-600" : "bg-[#e6f4fb] text-[#1688bd]"}`}>{listening ? "●" : "◉"}</button><input id="video-topic" value={slide ? question : prompt} onChange={(event) => slide ? setQuestion(event.target.value) : setPrompt(event.target.value)} onKeyDown={(event) => event.key === "Enter" && (slide ? askTutor() : generate())} placeholder={slide ? t("askPlaceholder") : t("teachPlaceholder")} className="min-w-0 flex-1 bg-transparent px-2 text-sm text-[#16243a] outline-none placeholder:text-[#9aa7b8]" /><button type="button" onClick={slide ? askTutor : generate} disabled={slide ? asking || !question.trim() : loading || !prompt.trim()} className="grid h-11 min-w-11 place-items-center rounded-2xl bg-[#2aa8df] px-4 text-sm font-black text-white disabled:opacity-40">{loading || asking ? "…" : "↑"}</button></div>
            {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
          </div>
        </section>

        <aside className={`career-guide-stage tutor-scene-${preferences.scene} relative m-3 flex min-h-[430px] flex-col overflow-hidden rounded-[28px] border border-[#a9d5ee] p-5 xl:ms-0`}><div className="absolute inset-0 career-grid-soft opacity-50" /><div className="relative flex items-center justify-between"><span className="text-[10px] font-black uppercase tracking-[.14em] text-[#1688bd]">{t("tutorOnline")}</span><span className="status-dot" /></div><div className="relative my-auto"><TutorAvatar speaking={busy} motion={preferences.motion} character={preferences.character} /></div><div className="relative rounded-[20px] border border-white/80 bg-white/75 p-4 shadow-lg backdrop-blur-xl"><p className="text-xs font-black text-[#142137]">{busy ? `${preferences.character === "nova" ? "Nova" : preferences.character === "atlas" ? "Atlas" : preferences.character === "mira" ? "Mira" : "Echo"} is speaking…` : "Ask your guide anything"}</p><p className="mt-1 text-xs leading-5 text-[#617187]">{answer || "I’ll explain the concept, show an example, and help you turn it into proof for your career."}</p></div></aside>
      </div>
    </section>

    {slides.length > 0 && <section className="career-glass rounded-[26px] p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-extrabold">{t("lessonPath")}</h2><p className="mt-1 text-xs text-[#64748b]">{t("jumpStep")}</p></div></div><ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{slides.map((item,index)=><li key={`${item.title}-${index}`}><button type="button" onClick={() => selectSlide(index)} aria-current={current === index ? "step" : undefined} className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${current === index ? "border-[#2aa8df]/40 bg-[#e5f5fb] text-[#1688bd]" : "border-white bg-white/60 hover:bg-white"}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white font-mono text-xs font-black shadow-sm">{item.marker}</span><span className="min-w-0"><strong className="block truncate text-sm">{item.title}</strong><span className="block truncate text-xs text-[#7b879c]">{item.eyebrow}</span></span></button></li>)}</ol></section>}
    <p className="text-center text-[11px] font-semibold text-[#748196]">CareerTutor uses AI and can make mistakes. Check important information.</p>
  </div>;
}
