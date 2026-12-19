"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Lesson = {
  lesson: string;
  example?: string;
  exercise: string;
  quiz: string[];
  nextStep?: string;
};

type Slide = {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
  accent: string;
  icon: string;
};

const suggestions = ["Teach me RAG systems", "Explain system design", "Help me learn PyTorch"];

function buildSlides(topic: string, lesson: Lesson): Slide[] {
  return [
    { eyebrow: "CareerTutor video lesson", title: topic, body: "A focused lesson with an example, practice task, and knowledge check.", accent: "from-[#566ff4] to-[#7a59df]", icon: "✦" },
    { eyebrow: "01 · Core concept", title: "Understand the idea", body: lesson.lesson, accent: "from-[#203967] to-[#665be4]", icon: "◇" },
    { eyebrow: "02 · Worked example", title: "See it in context", body: lesson.example || `Apply ${topic} to a small, realistic project and explain each decision.`, accent: "from-[#1f7165] to-[#2ebd91]", icon: "↗" },
    { eyebrow: "03 · Practice", title: "Build evidence", body: lesson.exercise, accent: "from-[#79522d] to-[#df8a42]", icon: "⌁" },
    { eyebrow: "04 · Knowledge check", title: "Test your understanding", body: "Pause and answer each question out loud before continuing.", bullets: lesson.quiz, accent: "from-[#46347d] to-[#8a63da]", icon: "?" },
    { eyebrow: "Lesson complete", title: "Your next move", body: lesson.nextStep || "Complete the exercise and add the result to your career roadmap.", accent: "from-[#173d55] to-[#2e8d9f]", icon: "✓" },
  ];
}

function narrationFor(slide: Slide) {
  return [slide.title, slide.body, ...(slide.bullets ?? [])].join(". ");
}

export function VideoTutor() {
  const [prompt, setPrompt] = useState("");
  const [topic, setTopic] = useState("");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [narration, setNarration] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const player = useRef<HTMLDivElement>(null);
  const slides = useMemo(() => lesson ? buildSlides(topic, lesson) : [], [lesson, topic]);
  const slide = slides[current];

  useEffect(() => {
    if (!playing || !slide) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const advance = () => {
      if (current < slides.length - 1) setCurrent((value) => value + 1);
      else setPlaying(false);
    };

    const canSpeak = narration && "speechSynthesis" in window;
    if (canSpeak) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(narrationFor(slide));
      utterance.rate = 0.95;
      utterance.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      utterance.voice = voices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ?? null;
      utterance.onend = advance;
      utterance.onerror = () => {
        timer = setTimeout(advance, Math.max(5_000, narrationFor(slide).split(/\s+/).length * 350));
      };
      window.speechSynthesis.speak(utterance);
    } else {
      timer = setTimeout(advance, Math.max(5_000, narrationFor(slide).split(/\s+/).length * 350));
    }

    return () => {
      if (timer) clearTimeout(timer);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [current, narration, playing, slide, slides.length]);

  async function generate() {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setPlaying(false);
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to create the video lesson.");
      if (!body.response || typeof body.response !== "object" || typeof body.response.lesson !== "string") {
        throw new Error("The lesson format was incomplete. Please try again.");
      }
      setLesson(body.response as Lesson);
      setTopic(prompt.trim().slice(0, 120));
      setMode(body.mode === "demo" ? "demo" : "ai");
      setCurrent(0);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to create the video lesson.");
    } finally {
      setLoading(false);
    }
  }

  function togglePlayback() {
    if (!slides.length) return;
    if (current === slides.length - 1 && !playing) setCurrent(0);
    setPlaying((value) => !value);
  }

  function selectSlide(index: number) {
    setPlaying(false);
    setCurrent(index);
  }

  async function enterFullscreen() {
    if (player.current?.requestFullscreen) await player.current.requestFullscreen();
  }

  return <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
    <section className="space-y-6">
      <div className="card p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4"><label htmlFor="video-topic" className="text-sm font-extrabold">What should your video teach?</label><span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-black uppercase text-emerald-700">Free · no video API</span></div>
        <textarea id="video-topic" rows={4} value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Teach me RAG systems with a practical example…" className="mt-3 w-full resize-y rounded-2xl border border-[#dfe5ee] bg-[#fbfcfe] p-4 text-sm leading-6 outline-none transition focus:border-[#665be4] focus:ring-4 focus:ring-[#665be4]/10" />
        <div className="mt-4 flex flex-wrap gap-2">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => setPrompt(suggestion)} className="rounded-full border border-[#dfe5ee] px-3 py-1.5 text-xs font-bold text-[#59657b] hover:border-[#665be4] hover:text-[#665be4]">{suggestion}</button>)}</div>
        <button type="button" onClick={generate} disabled={loading || !prompt.trim()} className="mt-5 rounded-xl bg-[#665be4] px-5 py-3 text-sm font-extrabold text-white disabled:opacity-50">{loading ? "Creating video…" : "Generate free video lesson"}</button>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
      </div>

      <div ref={player} className="card overflow-hidden bg-[#0f1830] text-white">
        {slide ? <>
          <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${slide.accent} p-7 sm:p-12`} aria-live="polite">
            <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between gap-4"><p className="text-[10px] font-black uppercase tracking-[.2em] text-white/70 sm:text-xs">{slide.eyebrow}</p><span className="rounded-full bg-black/20 px-3 py-1 text-[10px] font-bold">{current + 1} / {slides.length}</span></div>
              <div className="my-auto max-w-3xl">
                <span className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-xl ${playing ? "animate-pulse" : ""}`}>{slide.icon}</span>
                <h2 className="text-2xl font-black tracking-tight sm:text-4xl">{slide.title}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-white/85 sm:text-lg sm:leading-8">{slide.body}</p>
                {slide.bullets && <ul className="mt-4 grid gap-2 text-xs text-white/90 sm:text-sm">{slide.bullets.map((item, index) => <li key={item} className="flex gap-3"><span className="font-black text-white/60">0{index + 1}</span><span>{item}</span></li>)}</ul>}
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${((current + 1) / slides.length) * 100}%` }} /></div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div className="flex items-center gap-2"><button type="button" onClick={() => selectSlide(Math.max(0, current - 1))} disabled={current === 0} aria-label="Previous scene" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 disabled:opacity-30">‹</button><button type="button" onClick={togglePlayback} className="min-w-24 rounded-full bg-white px-5 py-2 text-xs font-black text-[#10170e]">{playing ? "Pause" : current === slides.length - 1 ? "Replay" : "Play video"}</button><button type="button" onClick={() => selectSlide(Math.min(slides.length - 1, current + 1))} disabled={current === slides.length - 1} aria-label="Next scene" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 disabled:opacity-30">›</button></div>
            <div className="flex items-center gap-2"><button type="button" onClick={() => setNarration((value) => !value)} className="rounded-lg px-3 py-2 text-xs font-bold text-white/75 hover:bg-white/10">{narration ? "Voice on" : "Voice off"}</button><button type="button" onClick={enterFullscreen} className="rounded-lg px-3 py-2 text-xs font-bold text-white/75 hover:bg-white/10">Fullscreen</button></div>
          </div>
        </> : <div className="grid aspect-video place-items-center p-8 text-center"><div><span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-2xl">▶</span><h2 className="mt-5 text-xl font-extrabold">Your video lesson will appear here</h2><p className="mt-2 text-sm text-white/60">Choose a topic, generate the lesson, then press play.</p></div></div>}
      </div>
    </section>

    <aside className="card h-fit p-6">
      <div className="flex items-center justify-between"><h2 className="font-extrabold">Video scenes</h2>{mode && <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${mode === "demo" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>{mode === "demo" ? "Free demo" : "AI"}</span>}</div>
      <p className="mt-2 text-xs leading-5 text-[#68738a]">Animated slides, captions, and device narration are generated without a paid video service.</p>
      {slides.length ? <ol className="mt-5 space-y-2">{slides.map((item, index) => <li key={`${item.title}-${index}`}><button type="button" onClick={() => selectSlide(index)} aria-current={current === index ? "step" : undefined} className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${current === index ? "bg-[#eeebff] text-[#4059cf]" : "hover:bg-[#f7f8fb]"}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-xs font-black shadow-sm">{index + 1}</span><span className="min-w-0"><strong className="block truncate text-sm">{item.title}</strong><span className="block truncate text-xs text-[#7b879c]">{item.eyebrow}</span></span></button></li>)}</ol> : <div className="mt-5 rounded-2xl border border-dashed border-[#d8deea] p-5 text-center text-sm text-[#7b879c]">No scenes yet</div>}
    </aside>
  </div>;
}
