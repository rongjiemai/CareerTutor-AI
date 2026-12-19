import Link from "next/link";
import { BetaNotice } from "@/components/beta-notice";
import { Logo } from "@/components/logo";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <main className="grid min-h-screen bg-[#f5f3ec] lg:grid-cols-[1.05fr_.95fr]">
    <section className="flex flex-col px-6 py-7 sm:px-12">
      <div className="flex flex-wrap items-center justify-between gap-3"><Logo /><BetaNotice compact /></div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-14">
        <p className="mb-4 text-xs font-black uppercase tracking-[.16em] text-[#665be4]">Your next move starts here</p>
        <h1 className="text-4xl font-black tracking-[-.04em] sm:text-5xl">{title}</h1>
        <p className="mt-4 leading-7 text-[#697067]">{subtitle}</p>
        {children}
      </div>
      <Link href="/" className="text-sm font-black text-[#697067] hover:text-[#11190f]">← Back to home</Link>
    </section>
    <section className="relative hidden overflow-hidden bg-[#10170e] p-14 text-white lg:grid lg:place-items-center">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[64px] border-[#d9ff72]/10" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#665be4]/20 blur-3xl" />
      <div className="relative max-w-lg">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#d9ff72] text-xl font-black text-[#11190f]">↗</span>
        <p className="mt-8 text-xs font-black uppercase tracking-[.18em] text-[#d9ff72]">Clarity beats more content</p>
        <blockquote className="mt-5 text-4xl font-black leading-[1.08] tracking-[-.04em]">“I stopped collecting random courses and started building what the role actually asked for.”</blockquote>
        <div className="mt-9 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 font-black">AK</span><div><p className="font-extrabold">Alex Kim</p><p className="text-sm text-[#9ea79b]">CS student · AI engineering track</p></div></div>
      </div>
    </section>
  </main>;
}
