import Link from "next/link";

export function Logo({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight" aria-label="CareerTutor AI home">
      <span className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl text-sm font-black ${inverse ? "bg-[#d9ff72] text-[#11190f]" : "bg-[#11190f] text-[#d9ff72] after:absolute after:-bottom-3 after:-right-3 after:h-6 after:w-6 after:rounded-full after:bg-[#6f63ed]"}`}>CT</span>
      {!compact && <span className={`display text-[1.05rem] ${inverse ? "text-white" : "text-[#11190f]"}`}>CareerTutor <b className={inverse ? "text-[#d9ff72]" : "text-[#665be4]"}>AI</b></span>}
    </Link>
  );
}
