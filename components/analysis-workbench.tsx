"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Gap = { skill: string; status: "strong" | "weak" | "missing"; evidence: string[]; priority: number };
type Result = {
  analysis: {
    match_score: number;
    rationale: string;
    strengths: string[];
    skill_gaps: Gap[];
    recommendations: string[];
    score_dimensions: Record<string, number>;
  };
  roadmap: { id: string; title: string } | null;
  items: unknown[];
};

export function AnalysisWorkbench() {
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [hours, setHours] = useState(8);
  const isDemo = result?.analysis.rationale?.startsWith("[Demo mode]") ?? false;

  useEffect(() => {
    fetch("/api/analysis").then(async (response) => {
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to load analysis.");
      setResult(body.result);
    }).catch((caught) => setError(caught instanceof Error ? caught.message : "Unable to load analysis."))
      .finally(() => setLoading(false));
  }, []);

  async function analyze() {
    setRunning(true); setError("");
    try {
      const response = await fetch("/api/analysis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hoursPerWeek: hours }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Analysis failed.");
      setResult(body.result);
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Analysis failed."); }
    finally { setRunning(false); }
  }

  if (loading) return <div className="card mt-8 p-8 text-sm text-[#68738a]">Loading your latest analysis…</div>;

  return <div className="mt-8 space-y-6">
    <section className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between">
      <div><h2 className="text-lg font-extrabold">Run a fresh career analysis</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-[#68738a]">Uses your newest resume and target job to generate an evidence-based match score and roadmap.</p></div>
      <div className="flex items-end gap-3"><label className="text-xs font-bold text-[#68738a]">Hours / week<input type="number" min={1} max={40} value={hours} onChange={(event) => setHours(Number(event.target.value))} className="mt-1 block w-24 rounded-xl border border-[#dfe5ee] px-3 py-2 text-sm text-[#14213d]" /></label><button type="button" onClick={analyze} disabled={running} className="rounded-xl bg-[#665be4] px-5 py-2.5 text-sm font-extrabold text-white disabled:opacity-60">{running ? "Analyzing…" : result ? "Re-analyze" : "Analyze now"}</button></div>
    </section>
    {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div>}
    {isDemo && <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">Free Demo mode is active. This analysis uses local keyword evidence and does not consume paid API credits.</div>}
    {!result && !error && <section className="card grid min-h-64 place-items-center p-8 text-center"><div><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eeebff] text-xl text-[#665be4]">◇</span><h2 className="mt-4 text-xl font-extrabold">No analysis yet</h2><p className="mt-2 text-sm text-[#68738a]">Upload a resume, save a target job, then run your first analysis.</p></div></section>}
    {result && <>
      <section className="grid gap-5 xl:grid-cols-[320px_1fr]">
        <div className="card p-7 text-center"><p className="text-sm font-extrabold text-[#68738a]">Career match</p><div className="mx-auto mt-5 grid h-36 w-36 place-items-center rounded-full bg-[conic-gradient(#665be4_var(--score),#e8ecf5_0)] p-3" style={{ "--score": `${result.analysis.match_score}%` } as React.CSSProperties}><div className="grid h-full w-full place-items-center rounded-full bg-white"><span className="text-4xl font-black">{result.analysis.match_score}%</span></div></div><p className="mt-5 text-sm leading-6 text-[#68738a]">{result.analysis.rationale}</p></div>
        <div className="card p-7"><h2 className="text-lg font-extrabold">Readiness dimensions</h2><div className="mt-6 space-y-5">{Object.entries(result.analysis.score_dimensions ?? {}).map(([label, score]) => <div key={label}><div className="flex justify-between text-sm font-bold"><span className="capitalize">{label.replace(/([A-Z])/g, " $1")}</span><span>{score}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e8ecf5]"><div className="h-full rounded-full bg-[#665be4]" style={{ width: `${score}%` }} /></div></div>)}</div></div>
      </section>
      <section className="grid gap-5 xl:grid-cols-2"><div className="card p-7"><h2 className="text-lg font-extrabold">Demonstrated strengths</h2><ul className="mt-4 space-y-3">{result.analysis.strengths.map((item) => <li key={item} className="flex gap-3 text-sm leading-6"><span className="text-[#19a974]">✓</span>{item}</li>)}</ul></div><div className="card p-7"><h2 className="text-lg font-extrabold">Next recommendations</h2><ol className="mt-4 space-y-3">{result.analysis.recommendations.map((item, index) => <li key={item} className="flex gap-3 text-sm leading-6"><span className="font-black text-[#665be4]">{index + 1}.</span>{item}</li>)}</ol></div></section>
      <section className="card overflow-hidden"><div className="border-b border-[#e6eaf1] p-6"><h2 className="text-lg font-extrabold">Skill gap analysis</h2></div><div className="divide-y divide-[#e6eaf1]">{result.analysis.skill_gaps.map((gap) => <article key={gap.skill} className="grid gap-3 p-6 sm:grid-cols-[1fr_auto] sm:items-start"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-extrabold">{gap.skill}</h3><span className={`rounded-full px-2.5 py-1 text-[11px] font-black uppercase ${gap.status === "strong" ? "bg-emerald-50 text-emerald-700" : gap.status === "weak" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>{gap.status}</span></div><p className="mt-2 text-sm leading-6 text-[#68738a]">{gap.evidence.length ? gap.evidence.join(" · ") : "No resume evidence found."}</p></div><span className="text-xs font-black text-[#68738a]">Priority {gap.priority}/5</span></article>)}</div></section>
      <div className="text-right"><Link href="/dashboard/roadmap" className="inline-flex rounded-xl bg-[#10170e] px-5 py-3 text-sm font-extrabold text-white">Open my roadmap →</Link></div>
    </>}
  </div>;
}
