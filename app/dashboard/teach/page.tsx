"use client";

import { VideoTutor } from "@/components/video-tutor";
import { useLanguage } from "@/components/language-provider";

export default function Page() {
  const { t } = useLanguage();
  return <div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-center gap-3"><p className="text-sm font-bold text-[#5865f2]">{t("teachLabel")}</p><span className="rounded-full border border-cyan-300/30 bg-cyan-50 px-2.5 py-1 text-[10px] font-black uppercase text-cyan-700">Talk or type · 24/7</span></div><h1 className="mt-2 text-3xl font-extrabold tracking-tight">{t("teachTitle")}</h1><p className="mt-2 max-w-3xl text-[#64748b]">{t("teachBody")}</p><VideoTutor /></div>;
}
