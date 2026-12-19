import Link from "next/link";

export function Logo({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight" aria-label="CareerTutor AI home">
      <span className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl text-sm font-black ${inverse ? "border border-cyan-300/30 bg-cyan-300/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,.12)]" : "bg-gradient-to-br from-[#5865f2] to-[#22d3ee] text-white shadow-[0_8px_24px_rgba(88,101,242,.22)]"}`}>CT</span>
      {!compact && <span className={`display text-[1.05rem] ${inverse ? "text-white" : "text-[#0a1020]"}`}>CareerTutor <b className={inverse ? "text-cyan-300" : "text-[#5865f2]"}>AI</b></span>}
    </Link>
  );
}
