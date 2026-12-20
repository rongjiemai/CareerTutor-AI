"use client";

import { VideoTutor } from "@/components/video-tutor";
import { useLanguage } from "@/components/language-provider";

export default function Page() {
  const { t } = useLanguage();
  return <div className="mx-auto max-w-[1500px]"><div className="flex flex-wrap items-center gap-3"><p className="text-sm font-bold text-[#1688bd]">{t("teachLabel")}</p><span className="rounded-full border border-[#9dd6ec] bg-white/60 px-2.5 py-1 text-[10px] font-black uppercase text-[#1688bd]">Talk or type · 24/7</span></div><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b1830]">{t("teachTitle")}</h1><p className="mt-2 max-w-3xl text-[#5f7188]">{t("teachBody")}</p><VideoTutor /></div>;
}
