import Link from "next/link";
import { Logo } from "@/components/logo";
import { VideoTutor } from "@/components/video-tutor";

export default function TutorDemoPage() {
  return <main className="career-studio min-h-screen">
    <nav className="mx-auto flex h-20 w-[min(1500px,calc(100%-32px))] items-center justify-between border-b border-white/60"><Logo /><div className="flex items-center gap-3"><span className="hidden rounded-full border border-[#b8a9e7] bg-white/60 px-3 py-1.5 text-[10px] font-black uppercase text-[#6c52ca] sm:inline-flex">Free interactive demo</span><Link href="/login?next=/dashboard/teach" className="text-sm font-bold text-[#58667a]">Log in</Link><Link href="/signup" className="rounded-full bg-[#17151f] px-5 py-2.5 text-sm font-black" style={{ color: "white" }}>Start free ↗</Link></div></nav>
    <section className="mx-auto w-[min(1500px,calc(100%-32px))] py-8 sm:py-12"><div className="flex flex-wrap items-center gap-3"><p className="text-sm font-bold text-[#6c52ca]">CareerTutor animated lessons</p><span className="rounded-full border border-[#9ddfd8] bg-white/60 px-2.5 py-1 text-[10px] font-black uppercase text-[#238c82]">No login required</span></div><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b1830] sm:text-4xl">Turn any career question into a visual lesson</h1><p className="mt-3 max-w-3xl text-[#5f7188]">Type a topic, watch the generated scenes, listen to the narration, and interrupt the tutor whenever you need help.</p><VideoTutor publicDemo /></section>
  </main>;
}
