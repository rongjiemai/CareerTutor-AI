"use client";

import { useEffect, useState } from "react";

type Item = { id: string; position: number; title: string; skill: string; status: "not_started" | "in_progress" | "completed"; estimated_hours: number; outcome: string; evidence_required: string };
type Result = { roadmap: { title: string } | null; items: Item[] };

export function RoadmapView() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { fetch("/api/analysis").then(async (response) => { const body = await response.json(); if (!response.ok) throw new Error(body.error); setResult(body.result); }).catch((caught) => setError(caught instanceof Error ? caught.message : "Unable to load roadmap.")); }, []);
  async function update(item: Item, status: Item["status"]) {
    const response = await fetch(`/api/roadmap-items/${item.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    const body = await response.json();
    if (!response.ok) return setError(body.error || "Unable to update step.");
    setResult((current) => current ? { ...current, items: current.items.map((entry) => entry.id === item.id ? { ...entry, status } : entry) } : current);
  }
  if (error) return <div role="alert" className="card mt-8 p-6 text-sm font-semibold text-red-700">{error}</div>;
  if (!result) return <div className="card mt-8 p-8 text-sm text-[#68738a]">Loading roadmap…</div>;
  if (!result.roadmap) return <div className="card mt-8 p-8 text-center"><h2 className="text-xl font-extrabold">No roadmap yet</h2><p className="mt-2 text-sm text-[#68738a]">Run Career Analysis to generate your personalized roadmap.</p></div>;
  const completed = result.items.filter((item) => item.status === "completed").length;
  return <div className="mt-8 space-y-5"><section className="card p-6"><div className="flex items-center justify-between gap-4"><div><h2 className="text-lg font-extrabold">{result.roadmap.title}</h2><p className="mt-1 text-sm text-[#68738a]">{completed} of {result.items.length} steps completed</p></div><span className="text-2xl font-black text-[#665be4]">{result.items.length ? Math.round(completed / result.items.length * 100) : 0}%</span></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e8ecf5]"><div className="h-full bg-[#665be4]" style={{ width: `${result.items.length ? completed / result.items.length * 100 : 0}%` }} /></div></section>{result.items.map((item) => <article key={item.id} className="card p-6"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eeebff] font-black text-[#665be4]">{item.position}</span><div><p className="text-xs font-black uppercase tracking-wide text-[#665be4]">{item.skill} · {item.estimated_hours}h</p><h2 className="mt-1 text-lg font-extrabold">{item.title}</h2><p className="mt-2 text-sm leading-6 text-[#68738a]">{item.outcome}</p><p className="mt-3 text-xs font-bold text-[#3e4b64]">Evidence: {item.evidence_required}</p></div></div><select aria-label={`Status for ${item.title}`} value={item.status} onChange={(event) => update(item, event.target.value as Item["status"])} className="rounded-xl border border-[#dfe5ee] bg-white px-3 py-2 text-sm font-bold"><option value="not_started">Not started</option><option value="in_progress">In progress</option><option value="completed">Completed</option></select></div></article>)}</div>;
}

