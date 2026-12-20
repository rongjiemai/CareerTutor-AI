"use client";

import { useLanguage } from "@/components/language-provider";

export function BetaNotice({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  if (compact) {
    return <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-cyan-700"><span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />{t("freeBeta")}</span>;
  }

  return <div role="status" className="border-b border-cyan-300/10 bg-[#070b18] px-4 py-2.5 text-center text-xs font-bold text-cyan-300 sm:text-sm"><span className="me-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />{t("beta")}</div>;
}
