"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type SceneKind = "map" | "evidence" | "framework" | "result";

type LessonScene = {
  kicker: string;
  title: string;
  caption: string;
  kind: SceneKind;
};

type DemoLesson = {
  tag: string;
  title: string;
  duration: string;
  accent: string;
  scenes: LessonScene[];
};

const lessons: DemoLesson[] = [
  {
    tag: "Skill lesson",
    title: "SQL for product analysts",
    duration: "0:24",
    accent: "#7760dc",
    scenes: [
      { kicker: "Start with the decision", title: "What should the team improve next?", caption: "A useful analysis begins with a product decision—not a random query.", kind: "map" },
      { kicker: "Follow the signal", title: "Turn events into a measurable funnel", caption: "Connect signup, activation, and retention events to see where users stop.", kind: "evidence" },
      { kicker: "Write the query", title: "Group, compare, then explain", caption: "Use SQL to calculate conversion by segment and isolate the largest drop-off.", kind: "framework" },
      { kicker: "Create proof", title: "Recommend one testable action", caption: "Finish with a dashboard and one recommendation a product team can act on.", kind: "result" },
    ],
  },
  {
    tag: "Interview lesson",
    title: "Build a stronger STAR story",
    duration: "0:24",
    accent: "#2ba99b",
    scenes: [
      { kicker: "Situation", title: "Give only the context that matters", caption: "Set the scene in one sentence so the interviewer can follow the challenge.", kind: "map" },
      { kicker: "Task", title: "Make your responsibility unmistakable", caption: "Explain the outcome you personally owned—not what the whole team was doing.", kind: "evidence" },
      { kicker: "Action", title: "Show how you made decisions", caption: "Use two or three concrete actions that reveal your judgment and technical skill.", kind: "framework" },
      { kicker: "Result", title: "Close with evidence and reflection", caption: "Quantify the result, then explain what you would carry into the target role.", kind: "result" },
    ],
  },
  {
    tag: "Career roadmap",
    title: "Close your biggest skill gap",
    duration: "0:24",
    accent: "#d275a9",
    scenes: [
      { kicker: "Diagnose", title: "Separate missing skill from missing proof", caption: "Sometimes you know the skill, but your resume gives employers no evidence.", kind: "map" },
      { kicker: "Prioritize", title: "Focus on the gap that changes your odds", caption: "Rank each requirement by job importance and the strength of your current evidence.", kind: "evidence" },
      { kicker: "Practice", title: "Learn through one realistic project", caption: "Build a small project that mirrors the work described in the target job.", kind: "framework" },
      { kicker: "Publish", title: "Turn learning into visible credibility", caption: "Package the outcome as a portfolio case study, resume bullet, and interview story.", kind: "result" },
    ],
  },
];

const SCENE_MS = 6_000;

function SceneArt({ kind, accent }: { kind: SceneKind; accent: string }) {
  if (kind === "map") return (
    <div className="ctv-map" aria-hidden="true">
      <span className="ctv-node ctv-node-a">Question</span><i>→</i><span className="ctv-node ctv-node-b" style={{ borderColor: accent }}>Signal</span><i>→</i><span className="ctv-node ctv-node-c" style={{ background: accent }}>Decision</span>
    </div>
  );

  if (kind === "evidence") return (
    <div className="ctv-bars" aria-hidden="true">
      {[42, 74, 56, 88, 65].map((height, index) => <span key={height} style={{ height: `${height}%`, background: index === 3 ? accent : undefined, animationDelay: `${index * 120}ms` }} />)}
      <b style={{ color: accent }}>Strongest signal</b>
    </div>
  );

  if (kind === "framework") return (
    <div className="ctv-stack" aria-hidden="true">
      {["Define the outcome", "Build one example", "Explain the decision"].map((item, index) => <span key={item} style={{ animationDelay: `${index * 140}ms` }}><i style={{ background: accent }}>{index + 1}</i>{item}<b>✓</b></span>)}
    </div>
  );

  return (
    <div className="ctv-result" aria-hidden="true">
      <span className="ctv-result-ring" style={{ borderColor: accent, color: accent }}>✓</span>
      <div><b>Skill learned</b><b>Project ready</b><b>Evidence created</b></div>
    </div>
  );
}

export function CareerVideoGallery() {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const player = useRef<HTMLDivElement>(null);
  const lesson = lessons[lessonIndex];
  const scene = lesson.scenes[sceneIndex];
  const narration = useMemo(() => `${scene.title}. ${scene.caption}`, [scene]);
  const sceneDuration = SCENE_MS / speed;
  const elapsedSeconds = Math.min(24, Math.floor(sceneIndex * 6 + (progress / 100) * 6));

  useEffect(() => {
    if (!playing) return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      const nextProgress = Math.min(100, ((Date.now() - started) / sceneDuration) * 100);
      setProgress(nextProgress);
      if (nextProgress >= 100) {
        window.clearInterval(timer);
        setSceneIndex((value) => (value + 1) % lesson.scenes.length);
        setProgress(0);
      }
    }, 80);
    return () => window.clearInterval(timer);
  }, [lesson.scenes.length, playing, sceneDuration, sceneIndex]);

  useEffect(() => {
    if (!sound || !playing || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(narration);
    utterance.rate = 0.95 * speed;
    utterance.pitch = 1.02;
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [narration, playing, sound, speed]);

  useEffect(() => () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function chooseLesson(index: number) {
    setLessonIndex(index);
    setSceneIndex(0);
    setProgress(0);
    setPlaying(true);
  }

  function chooseScene(index: number) {
    setSceneIndex(index);
    setProgress(0);
  }

  function toggleSound() {
    if (sound && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setSound((value) => !value);
  }

  function cycleSpeed() {
    setSpeed((value) => value === 1 ? 1.25 : value === 1.25 ? 0.75 : 1);
    setProgress(0);
  }

  async function toggleFullscreen() {
    if (!player.current) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await player.current.requestFullscreen();
  }

  return (
    <section id="video-lessons" className="border-y border-[#17151f]/8 bg-[#17151f] py-24 text-white sm:py-32">
      <div className="vt-shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div><p className="vt-eyebrow text-[#8fe4db]">Generated career videos</p><h2 className="vt-display mt-4 max-w-3xl text-4xl leading-tight tracking-[-.04em] sm:text-6xl">Watch a skill become<br /><span className="text-[#a994f1]">clear, useful, and provable.</span></h2></div>
          <p className="max-w-md leading-7 text-white/55">Every lesson is rendered as interactive web animation, so it loads quickly, works on mobile, and can pause for your questions.</p>
        </div>

        <div className="mt-14 grid gap-4 xl:grid-cols-[minmax(0,1fr)_310px]">
          <div ref={player} className="ctv-player overflow-hidden rounded-[34px] border border-white/12 bg-[#efeaff] shadow-[0_34px_90px_rgba(0,0,0,.3)]">
            <div className="flex h-14 items-center justify-between border-b border-[#17151f]/10 bg-white/70 px-4 text-[#17151f] backdrop-blur sm:px-6">
              <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-xl text-[10px] font-black text-white" style={{ background: lesson.accent }}>CT</span><div><b className="block text-xs">CareerTutor Video</b><span className="block text-[9px] font-black uppercase tracking-[.13em] text-[#777180]">{lesson.tag}</span></div></div>
              <span className="rounded-full bg-[#17151f]/6 px-3 py-1.5 text-[10px] font-black">{sceneIndex + 1} / {lesson.scenes.length}</span>
            </div>

            <div className="ctv-stage relative grid min-h-[520px] overflow-hidden p-6 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <div className="ctv-grid absolute inset-0 opacity-60" />
              <div key={`${lessonIndex}-${sceneIndex}-copy`} className="ctv-copy relative z-10 max-w-xl">
                <span className="inline-flex rounded-full bg-white/70 px-3 py-2 text-[10px] font-black uppercase tracking-[.14em] shadow-sm" style={{ color: lesson.accent }}>{scene.kicker}</span>
                <h3 className="mt-6 text-4xl font-black leading-[1.02] tracking-[-.05em] text-[#191620] sm:text-5xl">{scene.title}</h3>
                <p aria-hidden={!captions} className={`mt-5 max-w-lg text-sm leading-7 text-[#625c6b] transition sm:text-base ${captions ? "opacity-100" : "opacity-0"}`}>{scene.caption}</p>
              </div>
              <div key={`${lessonIndex}-${sceneIndex}-art`} className="relative z-10 mt-8 min-h-[260px] lg:mt-0 lg:min-h-[390px]"><SceneArt kind={scene.kind} accent={lesson.accent} /></div>

              <div className="absolute inset-x-4 bottom-4 z-20 rounded-[22px] border border-white bg-white/88 p-2 text-[#17151f] shadow-[0_20px_50px_rgba(74,59,111,.16)] backdrop-blur-xl sm:inset-x-7 sm:bottom-7">
                <div className="mb-2 flex gap-1 px-1">{lesson.scenes.map((item, index) => <button key={item.title} type="button" aria-label={`Play scene ${index + 1}`} onClick={() => chooseScene(index)} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#d9d4df]"><span className="block h-full rounded-full" style={{ background: lesson.accent, width: index < sceneIndex ? "100%" : index === sceneIndex ? `${progress}%` : "0%" }} /></button>)}</div>
                <div className="flex items-center gap-1.5"><button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause video" : "Play video"} className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#17151f] text-xs font-black text-white">{playing ? "Ⅱ" : "▶"}</button><button type="button" onClick={toggleSound} aria-label={sound ? "Mute narration" : "Play narration"} aria-pressed={sound} className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-sm font-black ${sound ? "bg-[#e9e2ff] text-[#684dc9]" : "bg-[#f0edf4] text-[#716b77]"}`}>{sound ? "♪" : "⌁"}</button><div className="hidden min-w-0 lg:block"><b className="block truncate text-xs">{lesson.title}</b><span className="block text-[10px] text-[#817b88]">Interactive animation · ask questions anytime</span></div><span className="ms-auto hidden font-mono text-[10px] font-bold text-[#77717e] sm:block">0:{String(elapsedSeconds).padStart(2, "0")} / {lesson.duration}</span><button type="button" onClick={() => setCaptions((value) => !value)} aria-label="Toggle captions" aria-pressed={captions} className={`h-9 rounded-xl px-2.5 text-[10px] font-black ${captions ? "bg-[#e4f5f2] text-[#268d82]" : "text-[#77717e] hover:bg-[#f0edf4]"}`}>CC</button><button type="button" onClick={cycleSpeed} aria-label="Change playback speed" className="hidden h-9 min-w-10 rounded-xl px-2 text-[10px] font-black text-[#68616e] hover:bg-[#f0edf4] sm:block">{speed}×</button><button type="button" onClick={toggleFullscreen} aria-label="Full screen" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[#68616e] hover:bg-[#f0edf4]">⛶</button></div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            {lessons.map((item, index) => <button type="button" key={item.title} onClick={() => chooseLesson(index)} aria-current={lessonIndex === index ? "true" : undefined} className={`group min-h-36 rounded-[26px] border p-5 text-left transition ${lessonIndex === index ? "border-white/25 bg-white/[.12] shadow-[inset_0_1px_0_rgba(255,255,255,.1)]" : "border-white/8 bg-white/[.045] hover:border-white/18 hover:bg-white/[.08]"}`}><div className="flex items-center justify-between"><span className="text-[9px] font-black uppercase tracking-[.14em] text-white/45">{item.tag}</span><span className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-black text-white" style={{ background: item.accent }}>{lessonIndex === index ? "Ⅱ" : "▶"}</span></div><h3 className="mt-7 text-lg font-black leading-6">{item.title}</h3><div className="mt-4 flex items-center justify-between text-[10px] font-bold text-white/40"><span>{item.scenes.length} scenes</span><span>{item.duration}</span></div></button>)}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-white/10 bg-white/[.05] px-6 py-5 sm:flex-row"><p className="text-sm font-semibold text-white/65"><span className="me-2 text-[#8fe4db]">✦</span>These demos use browser animation and optional browser voice—no paid video API required.</p><Link href="/tutor-demo" className="vt-button bg-white text-[#4f3b9e]" style={{ color: "#4f3b9e" }}>Create my lesson <span aria-hidden="true">↗</span></Link></div>
      </div>
    </section>
  );
}
