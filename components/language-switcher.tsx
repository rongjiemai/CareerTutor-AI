"use client";

import { useEffect, useRef, useState } from "react";
import { languages, type Locale } from "@/lib/i18n";
import { useLanguage } from "@/components/language-provider";

export function LanguageSwitcher({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const current = languages.find((item) => item.code === locale) ?? languages[0];
  useEffect(() => {
    function close(event: MouseEvent) { if (root.current && !root.current.contains(event.target as Node)) setOpen(false); }
    document.addEventListener("mousedown", close); return () => document.removeEventListener("mousedown", close);
  }, []);
  function choose(next: Locale) { setLocale(next); setOpen(false); }
  return <div ref={root} className="relative">
    <button type="button" onClick={() => setOpen((value) => !value)} aria-haspopup="listbox" aria-expanded={open} className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold transition ${dark ? "border-white/10 bg-white/[.05] text-slate-300 hover:border-cyan-300/30" : "border-[#dbe2ee] bg-white/80 text-[#475569] hover:border-[#5865f2]/40"}`}><span aria-hidden>◎</span>{!compact && <span>{current.native}</span>}<span className="text-[9px] opacity-60">▾</span><span className="sr-only">{t("language")}</span></button>
    {open && <div role="listbox" aria-label={t("language")} className={`absolute end-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl ${dark ? "border-white/10 bg-[#10162b]/95" : "border-[#dbe2ee] bg-white/95"}`}>{languages.map((language)=><button type="button" role="option" aria-selected={locale === language.code} key={language.code} onClick={() => choose(language.code)} className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-start text-sm font-semibold transition ${locale === language.code ? dark ? "bg-cyan-300/10 text-cyan-300" : "bg-[#eef0ff] text-[#4f5ee8]" : dark ? "text-slate-400 hover:bg-white/[.05] hover:text-white" : "text-[#475569] hover:bg-[#f4f6fb]"}`}><span>{language.native}</span><span className="text-[10px] uppercase opacity-50">{language.code}</span></button>)}</div>}
  </div>;
}
