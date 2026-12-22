"use client";

import { useEffect, useMemo, useState } from "react";
import { defaultTutorPreferences, loadTutorPreferences, saveTutorPreferences, type TutorMotion, type TutorPreferences, type TutorScene } from "@/lib/tutor-preferences";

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

  const selectedVoice = useMemo(() => voices.find((voice) => voice.voiceURI === preferences.voiceURI), [preferences.voiceURI, voices]);

  function update<K extends keyof TutorPreferences>(key: K, value: TutorPreferences[K]) {
    setSaved(false);
    setPreferences((current) => ({ ...current, [key]: value }));
  }

  function saveExperience() {
    saveTutorPreferences(preferences);
    setSaved(true);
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
          <div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#1688bd]">Motion personality</p><h2 className="mt-2 text-2xl font-black text-[#142137]">How should Nova move?</h2></div><span className="text-2xl">✦</span></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{motions.map((motion) => <button key={motion.id} type="button" onClick={() => update("motion", motion.id)} aria-pressed={preferences.motion === motion.id} className={`flex items-center gap-4 rounded-[22px] border p-4 text-left transition ${preferences.motion === motion.id ? "border-[#2aa8df] bg-[#e6f5fb] shadow-[0_10px_28px_rgba(42,168,223,.12)]" : "border-white bg-white/55 hover:bg-white"}`}><span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl font-black ${preferences.motion === motion.id ? "bg-[#2aa8df] text-white" : "bg-[#edf3f7] text-[#607188]"}`}>{motion.icon}</span><span><strong className="block text-sm text-[#18263c]">{motion.title}</strong><span className="mt-1 block text-xs text-[#718096]">{motion.detail}</span></span></button>)}</div>

          <div className="mt-9 border-t border-white pt-8"><p className="text-xs font-black uppercase tracking-[.14em] text-[#1688bd]">Voice lab</p><h2 className="mt-2 text-2xl font-black text-[#142137]">Choose a voice and delivery</h2><div className="mt-5 grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2"><label className="label" htmlFor="tutor-voice">System voice</label><select id="tutor-voice" className="field" value={preferences.voiceURI} onChange={(event) => update("voiceURI", event.target.value)}><option value="">Automatic — match selected language</option>{voices.map((voice) => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} · {voice.lang}{voice.default ? " · Default" : ""}</option>)}</select><p className="mt-2 text-xs text-[#718096]">Available voices come from your browser and device.</p></div><RangeControl label="Speaking speed" value={preferences.rate} min={0.7} max={1.35} step={0.05} low="Relaxed" high="Energetic" onChange={(value) => update("rate", value)} /><RangeControl label="Voice pitch" value={preferences.pitch} min={0.7} max={1.4} step={0.05} low="Deep" high="Bright" onChange={(value) => update("pitch", value)} /></div><button type="button" onClick={previewVoice} className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#9bcfe3] bg-white/70 px-5 py-2.5 text-xs font-black text-[#1688bd] transition hover:bg-white"><span>▶</span> Preview voice</button></div>
        </div>

        <aside className={`relative min-h-[430px] bg-gradient-to-br p-6 ${scenes.find((scene) => scene.id === preferences.scene)?.className}`}><div className="absolute inset-0 career-grid-soft opacity-50" /><div className="relative flex items-center justify-between"><span className="rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] text-[#1688bd]">Live preview</span><span className="status-dot" /></div><div className={`relative mx-auto mt-16 grid h-52 w-52 place-items-center rounded-full border border-white/60 bg-white/25 shadow-[0_25px_60px_rgba(24,60,83,.18)] backdrop-blur-md tutor-motion-${preferences.motion}`}><div className="grid h-28 w-28 place-items-center rounded-full bg-white/80 text-center shadow-xl"><span><b className="block text-3xl text-[#2aa8df]">N</b><small className="font-black tracking-widest text-[#40516a]">NOVA</small></span></div><span className="absolute inset-3 rounded-full border border-dashed border-white/70" /></div><p className="relative mt-12 text-center text-sm font-black text-[#17304a]">{motions.find((motion) => motion.id === preferences.motion)?.title}</p></aside>
      </div>
      <div className="flex flex-col gap-5 border-t border-white bg-white/35 p-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#607188]">Workspace atmosphere</p><div className="mt-3 flex flex-wrap gap-2">{scenes.map((scene) => <button key={scene.id} type="button" onClick={() => update("scene", scene.id)} className={`rounded-full border px-4 py-2 text-xs font-black transition ${preferences.scene === scene.id ? "border-[#2aa8df] bg-[#2aa8df] text-white" : "border-white bg-white/65 text-[#52647b]"}`}>{scene.title}</button>)}</div></div><button type="button" onClick={saveExperience} className="rounded-full bg-[#2aa8df] px-7 py-3 text-sm font-black text-white shadow-[0_12px_28px_rgba(42,168,223,.25)]">{saved ? "Saved ✓" : "Save tutor style"}</button></div>
    </section>

    <section className="career-glass mt-6 rounded-[26px] p-6 sm:p-8"><div className="border-b border-white pb-6"><p className="text-xs font-black uppercase tracking-[.14em] text-[#718096]">Account profile</p><h2 className="mt-2 text-xl font-extrabold">Your career identity</h2></div><form action={submitProfile} className="mt-6 grid gap-5 sm:grid-cols-2"><div><label className="label" htmlFor="full-name">Full name</label><input className="field" id="full-name" name="fullName" placeholder="Your name" maxLength={120} autoComplete="name" /></div><div><label className="label" htmlFor="headline">Career headline</label><input className="field" id="headline" name="headline" placeholder="CS student pursuing applied AI roles" maxLength={180} /></div>{profileMessage && <p role={profileStatus === "error" ? "alert" : "status"} className={`rounded-xl p-4 text-sm font-semibold sm:col-span-2 ${profileStatus === "error" ? "bg-[#fff0ef] text-[#a63c36]" : profileStatus === "demo" ? "bg-[#fff6df] text-[#866212]" : "bg-[#eaf8f4] text-[#167e61]"}`}>{profileMessage}</p>}<div className="flex justify-end sm:col-span-2"><button disabled={profileStatus === "saving"} className="rounded-full border border-[#b8cbd9] bg-white/70 px-6 py-3 text-sm font-black text-[#40516a] disabled:opacity-60">{profileStatus === "saving" ? "Saving…" : "Save profile"}</button></div></form></section>
  </div>;
}

function RangeControl({ label, value, min, max, step, low, high, onChange }: { label: string; value: number; min: number; max: number; step: number; low: string; high: string; onChange: (value: number) => void }) {
  return <div><div className="flex items-center justify-between"><label className="label mb-0">{label}</label><span className="rounded-full bg-[#e6f5fb] px-2.5 py-1 text-[10px] font-black text-[#1688bd]">{value.toFixed(2)}×</span></div><input type="range" aria-label={label} value={value} min={min} max={max} step={step} onChange={(event) => onChange(Number(event.target.value))} className="mt-4 w-full accent-[#2aa8df]" /><div className="mt-1 flex justify-between text-[10px] font-bold text-[#8b98aa]"><span>{low}</span><span>{high}</span></div></div>;
}
