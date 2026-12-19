import { VideoTutor } from "@/components/video-tutor";

export default function Page() {
  return <div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-center gap-3"><p className="text-sm font-bold text-[#5865f2]">Interactive AI video tutor</p><span className="rounded-full border border-cyan-300/30 bg-cyan-50 px-2.5 py-1 text-[10px] font-black uppercase text-cyan-700">Talk or type · 24/7</span></div><h1 className="mt-2 text-3xl font-extrabold tracking-tight">Learn with a tutor, not a chat window.</h1><p className="mt-2 max-w-3xl text-[#64748b]">Your tutor teaches career skills on a live board, talks through each step, and lets you interrupt with a typed or spoken question at any time.</p><VideoTutor /></div>;
}
