import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight" aria-label="CareerTutor AI home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#4f6df5] to-[#7c5ce7] text-sm font-black text-white">CT</span>
      {!compact && <span className="display text-[1.05rem]">CareerTutor <b className="text-[#4f6df5]">AI</b></span>}
    </Link>
  );
}
