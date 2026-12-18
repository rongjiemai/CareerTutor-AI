export function BetaNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4d6] px-3 py-1 text-[10px] font-black uppercase tracking-wide text-[#805d0b]"><span className="h-1.5 w-1.5 rounded-full bg-[#e8a51c]" />Public beta · Free testing</span>;
  }

  return <div role="status" className="border-b border-[#dce3f4] bg-[#eef2ff] px-4 py-2.5 text-center text-xs font-bold text-[#4056b5] sm:text-sm">CareerTutor AI is currently in public beta — all features are free to test during the trial period.</div>;
}
