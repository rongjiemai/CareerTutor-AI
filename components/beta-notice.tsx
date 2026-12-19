export function BetaNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9ff72] px-3 py-1 text-[10px] font-black uppercase tracking-wide text-[#11190f]"><span className="h-1.5 w-1.5 rounded-full bg-[#11190f]" />Public beta · Free testing</span>;
  }

  return <div role="status" className="border-b border-[#2e392a] bg-[#11190f] px-4 py-2.5 text-center text-xs font-bold text-[#d9ff72] sm:text-sm">CareerTutor AI is in public beta · All features are free during testing</div>;
}
