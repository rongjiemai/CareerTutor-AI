import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  let firstName = "there";
  let hasResume = false;
  let hasTargetJob = false;
  let analysis: { id: string; match_score: number | null; skill_gaps: unknown } | null = null;
  let roadmapItems: { status: string }[] = [];

  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const [profileResult, resumeResult, jobResult, analysisResult] = await Promise.all([
        supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
        supabase.from("resumes").select("id").eq("user_id", user.id).limit(1).maybeSingle(),
        supabase.from("target_jobs").select("id").eq("user_id", user.id).limit(1).maybeSingle(),
        supabase.from("career_analyses").select("id, match_score, skill_gaps").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
      ]);
      const fullName = profileResult.data?.full_name ?? user.user_metadata.full_name;
      firstName = typeof fullName === "string" && fullName.trim() ? fullName.trim().split(/\s+/)[0] : "there";
      hasResume = Boolean(resumeResult.data);
      hasTargetJob = Boolean(jobResult.data);
      analysis = analysisResult.data;
      if (analysis) {
        const { data: roadmap } = await supabase.from("roadmaps").select("id").eq("career_analysis_id", analysis.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
        if (roadmap) roadmapItems = (await supabase.from("roadmap_items").select("status").eq("roadmap_id", roadmap.id)).data ?? [];
      }
    }
  }

  const score = analysis?.match_score ?? null;
  const completed = roadmapItems.filter((item) => item.status === "completed").length;

  return <div className="mx-auto max-w-[1500px]">
    <section className="career-glass overflow-hidden rounded-[34px]">
      <div className="grid min-h-[650px] xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="min-w-0 p-6 sm:p-9 xl:p-12">
          <p className="text-sm font-extrabold text-[#64758b]">Your personal career studio</p>
          <h1 className="mt-1 text-4xl font-black tracking-[-.045em] text-[#0b1830] sm:text-5xl">Good {greeting()}, {firstName}</h1>
          <p className="mt-3 text-lg text-[#53657b]">What would you like to move forward today?</p>
          <div className="mt-7 flex gap-3 overflow-x-auto pb-2">
            {[["All", "/dashboard"], ["My profile", "/dashboard/resume"], ["Career matches", "/dashboard/analysis"], ["Learning plan", "/dashboard/roadmap"]].map(([label, href], index) => <Link key={label} href={href} className={`shrink-0 rounded-full border px-6 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 ${index === 0 ? "border-[#2aa8df] bg-[#2aa8df] text-white shadow-[0_10px_25px_rgba(42,168,223,.22)]" : "border-[#bac8d5] bg-white/72 text-[#364a63] hover:border-[#2aa8df]"}`}>{label}</Link>)}
          </div>

          <div className="mt-6 overflow-hidden rounded-[28px] border border-white/80 bg-white/76 shadow-[0_22px_55px_rgba(69,81,98,.12)]">
            <div className="grid md:grid-cols-[.85fr_1.15fr]">
              <div className="career-feature-visual relative min-h-[245px] overflow-hidden p-7"><div className="absolute inset-0 career-grid-soft" /><div className="relative flex h-full flex-col justify-between"><span className="w-fit rounded-full bg-[#25b77b] px-3 py-1 text-[11px] font-black uppercase tracking-[.12em] text-white">Recommended</span><div><div className="flex items-end gap-2" aria-hidden><span className="h-12 w-10 rounded-t-xl bg-[#5665e8]" /><span className="h-20 w-10 rounded-t-xl bg-[#2aa8df]" /><span className="h-28 w-10 rounded-t-xl bg-[#38c9ad]" /><span className="mb-1 text-4xl font-black text-[#0d2845]">↗</span></div><p className="mt-4 text-xs font-black uppercase tracking-[.14em] text-[#2f5774]">This week&apos;s focus</p></div></div></div>
              <div className="flex min-h-[245px] flex-col justify-center p-7 sm:p-9"><span className="w-fit rounded-full bg-[#e5f5fb] px-3 py-1 text-[11px] font-black uppercase tracking-[.12em] text-[#1688bd]">Featured career mission</span><h2 className="mt-4 text-2xl font-black tracking-tight text-[#101b31] sm:text-3xl">Build proof for your target role</h2><p className="mt-3 text-sm leading-6 text-[#607188]">Use your resume and target job to find the highest-impact skill gap, then turn it into a project you can show.</p><Link href={hasResume && hasTargetJob ? "/dashboard/analysis" : hasResume ? "/dashboard/target-jobs" : "/dashboard/resume"} className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-[#2aa8df] px-6 py-3 text-sm font-black text-white shadow-[0_12px_28px_rgba(42,168,223,.25)] transition hover:-translate-y-0.5">{hasResume && hasTargetJob ? "Open analysis" : "Start setup"} <span>→</span></Link></div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <QuickCard icon="▤" color="blue" title="Resume" detail={hasResume ? "Ready" : "Add yours"} href="/dashboard/resume" />
            <QuickCard icon="◎" color="mint" title="Target job" detail={hasTargetJob ? "Selected" : "Choose one"} href="/dashboard/target-jobs" />
            <QuickCard icon={score === null ? "◇" : String(score)} color="violet" title="Readiness" detail={score === null ? "Run analysis" : "Match score"} href="/dashboard/analysis" />
            <QuickCard icon="↗" color="yellow" title="Roadmap" detail={roadmapItems.length ? `${completed}/${roadmapItems.length} complete` : "Create plan"} href="/dashboard/roadmap" />
          </div>
        </div>

        <aside className="career-guide-stage relative m-3 flex min-h-[430px] flex-col overflow-hidden rounded-[30px] border border-[#a9d5ee] p-6 xl:m-4 xl:ms-0"><div className="absolute inset-0 career-grid-soft opacity-50" /><div className="relative flex items-center justify-between"><span className="rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] text-[#1688bd]">AI coach online</span><span className="status-dot" /></div><div className="career-guide-float relative my-auto"><CareerGuide /></div><div className="relative rounded-[22px] border border-white/80 bg-white/72 p-4 text-center shadow-lg backdrop-blur-xl"><p className="text-sm font-black text-[#16243a]">Hi, I&apos;m Nova</p><p className="mt-1 text-xs leading-5 text-[#617187]">I can teach a missing skill, review your plan, or practice an interview with you.</p><Link href="/dashboard/teach" className="mt-3 inline-flex text-xs font-black text-[#1688bd]">Start a session →</Link></div></aside>
      </div>
    </section>
    <p className="mt-3 text-center text-[11px] font-semibold text-[#748196]">CareerTutor uses AI and can make mistakes. Check important career information.</p>
  </div>;
}

function greeting() { const hour = new Date().getHours(); return hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening"; }

function QuickCard({ icon, color, title, detail, href }: { icon: string; color: "blue" | "mint" | "violet" | "yellow"; title: string; detail: string; href: string }) {
  const tones = { blue: "bg-[#e8f3ff] text-[#67aef5]", mint: "bg-[#e3fbef] text-[#52dca0]", violet: "bg-[#efeaff] text-[#a58af5]", yellow: "bg-[#fff6d8] text-[#e9bd31]" };
  return <Link href={href} className="group rounded-[24px] border border-white/80 bg-white/72 p-5 shadow-[0_12px_32px_rgba(60,72,88,.08)] transition duration-300 hover:-translate-y-1 hover:bg-white"><span className={`grid h-11 w-11 place-items-center rounded-2xl text-lg font-black ${tones[color]}`}>{icon}</span><h3 className="mt-5 font-black text-[#142137]">{title}</h3><p className="mt-1 text-xs font-semibold text-[#718096]">{detail}</p></Link>;
}

function CareerGuide() {
  return <div className="relative mx-auto h-[330px] w-[240px]" aria-label="Animated CareerTutor guide"><div className="absolute left-1/2 top-8 h-40 w-36 -translate-x-1/2 rounded-[48%_48%_44%_44%] bg-gradient-to-b from-[#d5a181] to-[#b8795d] shadow-[0_22px_40px_rgba(62,43,36,.18)]"><div className="absolute -left-3 -right-3 -top-5 h-24 rounded-[50%_50%_34%_34%] bg-[#172238]" /><div className="career-blink absolute left-5 top-[70px] h-2 w-3 rounded-full bg-[#172238]" /><div className="career-blink absolute right-5 top-[70px] h-2 w-3 rounded-full bg-[#172238]" /><div className="absolute left-1/2 top-[112px] h-1.5 w-9 -translate-x-1/2 rounded-full bg-[#8d4f4f]" /></div><div className="absolute bottom-0 left-1/2 h-40 w-52 -translate-x-1/2 rounded-t-[70px] bg-gradient-to-b from-white to-[#dbe9f4] shadow-[0_20px_45px_rgba(44,70,91,.16)]"><div className="absolute left-1/2 top-0 h-11 w-9 -translate-x-1/2 bg-[#bb7f62]" /><div className="absolute left-1/2 top-16 -translate-x-1/2 rounded-full bg-[#2aa8df] px-4 py-2 text-[9px] font-black tracking-[.16em] text-white">CAREER AI</div></div><div className="absolute inset-x-6 bottom-1 h-2 rounded-full bg-[#1488bf]/20 blur-md" /></div>;
}
