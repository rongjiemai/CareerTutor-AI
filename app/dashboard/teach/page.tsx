"use client";

import { VideoTutor } from "@/components/video-tutor";
import { useLanguage } from "@/components/language-provider";

export default function Page() {
  const { t } = useLanguage();
  return <div className="mx-auto max-w-[1500px]"><div className="flex flex-wrap items-center gap-3"><p className="text-sm font-bold text-[#6c52ca]">{t("teachLabel")}</p><span className="rounded-full border border-[#b8a9e7] bg-white/60 px-2.5 py-1 text-[10px] font-black uppercase text-[#6c52ca]">Question → animated lesson</span><span className="rounded-full border border-[#9ddfd8] bg-white/60 px-2.5 py-1 text-[10px] font-black uppercase text-[#238c82]">Interrupt anytime</span></div><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b1830]">Create a lesson for any career skill</h1><p className="mt-2 max-w-3xl text-[#5f7188]">Ask a question and CareerTutor turns it into a narrated visual lesson with examples, practice, and a knowledge check.</p><VideoTutor /></div>;
}
