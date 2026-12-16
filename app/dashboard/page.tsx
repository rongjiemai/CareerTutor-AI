import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  let firstName = "there";
  let hasResume = false;
  let hasTargetJob = false;

  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const [profileResult, resumeResult, jobResult] = await Promise.all([
        supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
        supabase.from("resumes").select("id").eq("user_id", user.id).limit(1).maybeSingle(),
        supabase.from("target_jobs").select("id").eq("user_id", user.id).limit(1).maybeSingle(),
      ]);
      const fullName = profileResult.data?.full_name ?? user.user_metadata.full_name;
      firstName = typeof fullName === "string" && fullName.trim() ? fullName.trim().split(/\s+/)[0] : "there";
      hasResume = Boolean(resumeResult.data);
      hasTargetJob = Boolean(jobResult.data);
    }
  }

  return <div className="mx-auto max-w-6xl"><p className="text-sm font-bold text-[#4f6df5]">Your career workspace</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight">Welcome, {firstName}</h1><p className="mt-2 text-[#68738a]">Let’s turn your next career goal into something you can act on.</p><div className="mt-8 grid gap-5 lg:grid-cols-3"><SetupCard title="Add your resume" description="Upload your latest PDF or DOCX so we can map your skills and experience." href="/dashboard/resume" action={hasResume ? "View resume" : "Upload resume"} status={hasResume ? "Added" : "Not started"} /><SetupCard title="Choose a target job" description="Paste a role you want and we’ll identify its most important requirements." href="/dashboard/target-jobs" action={hasTargetJob ? "View target jobs" : "Add target job"} status={hasTargetJob ? "Added" : "Not started"} /><div className="card p-6"><div className="flex items-center justify-between"><p className="font-extrabold">Career readiness</p><span className="text-xs font-black uppercase tracking-wider text-[#8b96aa]">Locked</span></div><div className="mx-auto mt-7 grid h-32 w-32 place-items-center rounded-full bg-[conic-gradient(#dce1eb_0_32%,#f2f4f8_32%)]"><span className="grid h-24 w-24 place-items-center rounded-full bg-white text-3xl font-extrabold">—</span></div><p className="mt-5 text-center text-sm text-[#68738a]">{hasResume && hasTargetJob ? "Career analysis arrives in Phase 2." : "Add a resume and target job to prepare your analysis."}</p></div></div><div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_.65fr]"><section className="card p-6"><div className="flex items-center justify-between"><div><h2 className="text-xl font-extrabold">Your roadmap</h2><p className="mt-1 text-sm text-[#68738a]">A plan built around your biggest career gaps.</p></div><span className="rounded-full bg-[#f1f3f7] px-3 py-1 text-xs font-bold text-[#738097]">Waiting for analysis</span></div><div className="mt-7 grid min-h-40 place-items-center rounded-2xl border border-dashed border-[#ccd4e1] bg-[#fafbfc] p-8 text-center"><div><p className="text-3xl">↗</p><p className="mt-2 font-extrabold">Your learning path will appear here</p><p className="mt-1 text-sm text-[#68738a]">We’ll prioritize skills by impact, effort, and proof.</p></div></div></section><section className="card p-6"><h2 className="text-xl font-extrabold">Skill gaps</h2><p className="mt-1 text-sm text-[#68738a]">The requirements holding you back.</p><div className="mt-7 space-y-3">{["Technical skills","Project evidence","Interview readiness"].map(item=><div key={item} className="flex items-center gap-3 rounded-xl bg-[#f7f8fb] p-3 text-sm font-bold text-[#8792a5]"><span className="h-2 w-2 rounded-full bg-[#d2d8e2]" />{item}</div>)}</div></section></div></div>;
}

function SetupCard({ title, description, href, action, status }: { title: string; description: string; href: string; action: string; status: string }) { const complete = status === "Added"; return <div className="card p-6"><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef0ff] text-[#4f6df5]">{complete ? "✓" : "＋"}</span><span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${complete ? "bg-[#e8f8f3] text-[#168565]" : "bg-[#fff3d8] text-[#9a6a00]"}`}>{status}</span></div><h2 className="mt-5 text-xl font-extrabold">{title}</h2><p className="mt-2 min-h-12 text-sm leading-6 text-[#68738a]">{description}</p><Link href={href} className="mt-5 inline-flex text-sm font-extrabold text-[#4f6df5]">{action} →</Link></div> }
