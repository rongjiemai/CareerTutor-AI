"use client";

import { useEffect, useMemo, useState } from "react";
import { defaultTutorPreferences, loadTutorPreferences, saveTutorPreferences, type TutorCharacter, type TutorMotion, type TutorPreferences, type TutorScene } from "@/lib/tutor-preferences";

const characters: { id: TutorCharacter; name: string; role: string; voice: string; gradient: string; skin: string; hair: string; rate: number; pitch: number }[] = [
  { id: "nova", name: "Nova", role: "Warm mentor", voice: "Warm · encouraging", gradient: "from-[#7dd3fc] to-[#5865f2]", skin: "#d69b79", hair: "#172238", rate: 0.95, pitch: 1.05 },
  { id: "atlas", name: "Atlas", role: "Calm strategist", voice: "Deep · measured", gradient: "from-[#63c7b2] to-[#215f70]", skin: "#8f5f48", hair: "#241c1a", rate: 0.86, pitch: 0.8 },
  { id: "mira", name: "Mira", role: "Energetic coach", voice: "Bright · energetic", gradient: "from-[#fb8bb8] to-[#8b5cf6]", skin: "#efc09f", hair: "#6f2e55", rate: 1.08, pitch: 1.2 },
  { id: "echo", name: "Echo", role: "Future guide", voice: "Clear · digital", gradient: "from-[#22d3ee] to-[#334155]", skin: "#91e7ef", hair: "#164e63", rate: 1, pitch: 0.95 },
];

const motions: { id: TutorMotion; icon: string; title: string; detail: string }[] = [
  { id: "float", icon: "↕", title: "Gentle float", detail: "A calm, natural hover" },
  { id: "orbit", icon: "◎", title: "Hologram orbit", detail: "A futuristic circular motion" },
  { id: "pulse", icon: "✦", title: "Energy pulse", detail: "Rhythmic glow while thinking" },
  { id: "calm", icon: "—", title: "Still focus", detail: "Minimal movement, fewer distractions" },
];

const scenes: { id: TutorScene; title: string; className: string }[] = [
  { id: "sunrise", title: "Warm studio", className: "from-[#f5d7b7] via-[#e5f3f8] to-[#bcdff0]" },
  { id: "aurora", title: "Aurora lab", className: "from-[#c9c3ff] via-[#c5f3ee] to-[#82cce7]" },
  { id: "focus", title: "Midnight focus", className: "from-[#111b35] via-[#263a5c] to-[#287a91]" },
];

export default function SettingsPage() {
  const [preferences, setPreferences] = useState<TutorPreferences>(defaultTutorPreferences);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [saved, setSaved] = useState(false);
  const [profileStatus, setProfileStatus] = useState<"idle" | "saving" | "saved" | "demo" | "error">("idle");
  const [profileMessage, setProfileMessage] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setPreferences(loadTutorPreferences()));
    if (!("speechSynthesis" in window)) return;
    const refresh = () => setVoices(window.speechSynthesis.getVoices());
    refresh();
    window.speechSynthesis.addEventListener("voiceschanged", refresh);
    return () => { window.cancelAnimationFrame(frame); window.speechSynthesis.removeEventListener("voiceschanged", refresh); };
  }, []);

  const selectedVoice = useMemo(() => {
    const explicit = voices.find((voice) => voice.voiceURI === preferences.voiceURI);
    const pairedIndex = { nova: 0, atlas: 1, mira: 2, echo: 3 }[preferences.character];
    return explicit ?? voices[pairedIndex % Math.max(voices.length, 1)];
  }, [preferences.character, preferences.voiceURI, voices]);

  function update<K extends keyof TutorPreferences>(key: K, value: TutorPreferences[K]) {
    setSaved(false);
    setPreferences((current) => ({ ...current, [key]: value }));
  }

  function saveExperience() {
    saveTutorPreferences(preferences);
    setSaved(true);
  }

  function chooseCharacter(character: typeof characters[number]) {
    setSaved(false);
    setPreferences((current) => ({ ...current, character: character.id, rate: character.rate, pitch: character.pitch }));
  }

  function previewVoice() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const sample = new SpeechSynthesisUtterance("Hi, I’m Nova. Let’s turn your next career goal into a skill you can prove.");
    sample.voice = selectedVoice ?? null;
    sample.rate = preferences.rate;
    sample.pitch = preferences.pitch;
    window.speechSynthesis.speak(sample);
  }

  async function submitProfile(formData: FormData) {
    setProfileStatus("saving"); setProfileMessage("");
    try {
      const response = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName: formData.get("fullName"), headline: formData.get("headline") }) });
      const payload = await response.json() as { error?: string };
      if (response.ok) { setProfileStatus("saved"); setProfileMessage("Profile changes saved."); }
      else if (response.status === 503) { setProfileStatus("demo"); setProfileMessage("Demo mode: connect Supabase to save profile changes."); }
      else { setProfileStatus("error"); setProfileMessage(payload.error ?? "Unable to save profile changes."); }
    } catch { setProfileStatus("error"); setProfileMessage("Unable to reach the server. Please try again."); }
  }

  return <div className="mx-auto max-w-[1200px] pb-10">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-black uppercase tracking-[.14em] text-[#1688bd]">Tutor studio</p><h1 className="mt-2 text-4xl font-black tracking-[-.04em] text-[#0b1830]">Make Nova feel like yours.</h1><p className="mt-3 max-w-2xl text-[#5f7188]">Choose how your AI tutor moves, sounds, and sets the mood while you learn.</p></div><span className="w-fit rounded-full border border-white bg-white/65 px-4 py-2 text-xs font-black text-[#1688bd]">Saved on this device</span></div>

    <section className="career-glass mt-8 overflow-hidden rounded-[30px]">
      <div className="grid lg:grid-cols-[1fr_320px]">
        <div className="p-6 sm:p-8">
          <div><p className="text-xs font-black uppercase tracking-[.14em] text-[#1688bd]">Choose your guide</p><h2 className="mt-2 text-2xl font-black text-[#142137]">Different people. Different energy.</h2><p className="mt-2 text-sm text-[#718096]">Each character comes with a paired voice style. You can fine-tune it below.</p></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{characters.map((character) => <button key={character.id} type="button" onClick={() => chooseCharacter(character)} aria-pressed={preferences.character === character.id} className={`group relative overflow-hidden rounded-[22px] border p-4 text-left transition ${preferences.character === character.id ? "border-[#2aa8df] bg-[#e6f5fb] shadow-[0_10px_28px_rgba(42,168,223,.12)]" : "border-white bg-white/55 hover:bg-white"}`}><div className={`absolute inset-y-0 right-0 w-20 bg-gradient-to-br opacity-15 ${character.gradient}`} /><div className="relative flex items-center gap-4"><span className={`relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${character.gradient}`}><span className="absolute top-3 h-8 w-8 rounded-[45%]" style={{ background: character.skin }}><span className="absolute -inset-x-1 -top-1 h-4 rounded-t-full" style={{ background: character.hair }} /></span><span className="absolute bottom-0 h-7 w-11 rounded-t-2xl bg-white/85" /></span><span><strong className="block text-base text-[#18263c]">{character.name}</strong><span className="mt-0.5 block text-xs font-bold text-[#52647b]">{character.role}</span><span className="mt-1 block text-[10px] text-[#8a97a8]">◉ {character.voice}</span></span>{preferences.character === character.id && <span className="ms-auto grid h-6 w-6 place-items-center rounded-full bg-[#2aa8df] text-[10px] font-black text-white">✓</span>}</div></button>)}</div>

          <div className="mt-9 border-t border-white pt-8">
          <div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#1688bd]">Motion personality</p><h2 className="mt-2 text-2xl font-black text-[#142137]">How should {characters.find((character) => character.id === preferences.character)?.name} move?</h2></div><span className="text-2xl">✦</span></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{motions.map((motion) => <button key={motion.id} type="button" onClick={() => update("motion", motion.id)} aria-pressed={preferences.motion === motion.id} className={`flex items-center gap-4 rounded-[22px] border p-4 text-left transition ${preferences.motion === motion.id ? "border-[#2aa8df] bg-[#e6f5fb] shadow-[0_10px_28px_rgba(42,168,223,.12)]" : "border-white bg-white/55 hover:bg-white"}`}><span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl font-black ${preferences.motion === motion.id ? "bg-[#2aa8df] text-white" : "bg-[#edf3f7] text-[#607188]"}`}>{motion.icon}</span><span><strong className="block text-sm text-[#18263c]">{motion.title}</strong><span className="mt-1 block text-xs text-[#718096]">{motion.detail}</span></span></button>)}</div>

          </div>

          <div className="mt-9 border-t border-white pt-8"><p className="text-xs font-black uppercase tracking-[.14em] text-[#1688bd]">Voice lab</p><h2 className="mt-2 text-2xl font-black text-[#142137]">{characters.find((character) => character.id === preferences.character)?.name}&apos;s paired voice</h2><div className="mt-5 grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2"><label className="label" htmlFor="tutor-voice">System voice</label><select id="tutor-voice" className="field" value={preferences.voiceURI} onChange={(event) => update("voiceURI", event.target.value)}><option value="">Automatic — match selected language</option>{voices.map((voice) => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} · {voice.lang}{voice.default ? " · Default" : ""}</option>)}</select><p className="mt-2 text-xs text-[#718096]">Character presets pair the delivery style. Available voice names come from your device.</p></div><RangeControl label="Speaking speed" value={preferences.rate} min={0.7} max={1.35} step={0.05} low="Relaxed" high="Energetic" onChange={(value) => update("rate", value)} /><RangeControl label="Voice pitch" value={preferences.pitch} min={0.7} max={1.4} step={0.05} low="Deep" high="Bright" onChange={(value) => update("pitch", value)} /></div><button type="button" onClick={previewVoice} className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#9bcfe3] bg-white/70 px-5 py-2.5 text-xs font-black text-[#1688bd] transition hover:bg-white"><span>▶</span> Preview paired voice</button></div>
        </div>

        <aside className={`relative min-h-[430px] bg-gradient-to-br p-6 ${scenes.find((scene) => scene.id === preferences.scene)?.className}`}><div className="absolute inset-0 career-grid-soft opacity-50" /><div className="relative flex items-center justify-between"><span className="rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] text-[#1688bd]">Live preview</span><span className="status-dot" /></div><CharacterPreview character={characters.find((character) => character.id === preferences.character) ?? characters[0]} motion={preferences.motion} /><p className="relative mt-7 text-center text-lg font-black text-[#17304a]">{characters.find((character) => character.id === preferences.character)?.name}</p><p className="relative mt-1 text-center text-xs font-bold text-[#52647b]">{motions.find((motion) => motion.id === preferences.motion)?.title} · paired voice</p></aside>
      </div>
      <div className="flex flex-col gap-5 border-t border-white bg-white/35 p-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#607188]">Workspace atmosphere</p><div className="mt-3 flex flex-wrap gap-2">{scenes.map((scene) => <button key={scene.id} type="button" onClick={() => update("scene", scene.id)} className={`rounded-full border px-4 py-2 text-xs font-black transition ${preferences.scene === scene.id ? "border-[#2aa8df] bg-[#2aa8df] text-white" : "border-white bg-white/65 text-[#52647b]"}`}>{scene.title}</button>)}</div></div><button type="button" onClick={saveExperience} className="rounded-full bg-[#2aa8df] px-7 py-3 text-sm font-black text-white shadow-[0_12px_28px_rgba(42,168,223,.25)]">{saved ? "Saved ✓" : "Save tutor style"}</button></div>
    </section>

    <section className="career-glass mt-6 rounded-[26px] p-6 sm:p-8"><div className="border-b border-white pb-6"><p className="text-xs font-black uppercase tracking-[.14em] text-[#718096]">Account profile</p><h2 className="mt-2 text-xl font-extrabold">Your career identity</h2></div><form action={submitProfile} className="mt-6 grid gap-5 sm:grid-cols-2"><div><label className="label" htmlFor="full-name">Full name</label><input className="field" id="full-name" name="fullName" placeholder="Your name" maxLength={120} autoComplete="name" /></div><div><label className="label" htmlFor="headline">Career headline</label><input className="field" id="headline" name="headline" placeholder="CS student pursuing applied AI roles" maxLength={180} /></div>{profileMessage && <p role={profileStatus === "error" ? "alert" : "status"} className={`rounded-xl p-4 text-sm font-semibold sm:col-span-2 ${profileStatus === "error" ? "bg-[#fff0ef] text-[#a63c36]" : profileStatus === "demo" ? "bg-[#fff6df] text-[#866212]" : "bg-[#eaf8f4] text-[#167e61]"}`}>{profileMessage}</p>}<div className="flex justify-end sm:col-span-2"><button disabled={profileStatus === "saving"} className="rounded-full border border-[#b8cbd9] bg-white/70 px-6 py-3 text-sm font-black text-[#40516a] disabled:opacity-60">{profileStatus === "saving" ? "Saving…" : "Save profile"}</button></div></form></section>
  </div>;
}

function CharacterPreview({ character, motion }: { character: typeof characters[number]; motion: TutorMotion }) {
  const isEcho = character.id === "echo";
  return <div className={`relative mx-auto mt-12 h-[255px] w-[220px] tutor-motion-${motion}`}><div className="absolute inset-x-4 bottom-1 h-5 rounded-full bg-[#17304a]/20 blur-xl" /><div className="absolute left-1/2 top-4 h-32 w-28 -translate-x-1/2 rounded-[48%_48%_44%_44%] shadow-xl" style={{ background: character.skin }}><div className={`absolute -left-2 -right-2 -top-4 h-20 ${character.id === "atlas" ? "rounded-t-[42%] rounded-b-2xl" : character.id === "mira" ? "rounded-[50%_50%_30%_30%]" : "rounded-[50%_50%_34%_34%]"}`} style={{ background: character.hair }} /><span className="career-blink absolute left-4 top-[58px] h-2 w-2.5 rounded-full bg-[#152238]" /><span className="career-blink absolute right-4 top-[58px] h-2 w-2.5 rounded-full bg-[#152238]" /><span className="absolute left-1/2 top-[90px] h-1.5 w-7 -translate-x-1/2 rounded-full bg-[#8d4f4f]" />{isEcho && <span className="absolute inset-2 rounded-[45%] border border-white/70 shadow-[0_0_18px_rgba(255,255,255,.8)]" />}</div><div className={`absolute bottom-0 left-1/2 h-32 w-48 -translate-x-1/2 rounded-t-[64px] bg-gradient-to-b ${character.gradient} shadow-xl`}><div className="absolute left-1/2 top-12 -translate-x-1/2 rounded-full bg-white/85 px-4 py-2 text-[9px] font-black tracking-[.14em] text-[#17304a]">{character.name.toUpperCase()}</div></div>{isEcho && <span className="absolute inset-0 rounded-full border border-dashed border-white/70" />}</div>;
}

function RangeControl({ label, value, min, max, step, low, high, onChange }: { label: string; value: number; min: number; max: number; step: number; low: string; high: string; onChange: (value: number) => void }) {
  return <div><div className="flex items-center justify-between"><label className="label mb-0">{label}</label><span className="rounded-full bg-[#e6f5fb] px-2.5 py-1 text-[10px] font-black text-[#1688bd]">{value.toFixed(2)}×</span></div><input type="range" aria-label={label} value={value} min={min} max={max} step={step} onChange={(event) => onChange(Number(event.target.value))} className="mt-4 w-full accent-[#2aa8df]" /><div className="mt-1 flex justify-between text-[10px] font-bold text-[#8b98aa]"><span>{low}</span><span>{high}</span></div></div>;
}
