"use client";

import { useState } from "react";

export function TargetJobForm() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "demo" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setStatus("saving");
    setMessage("");

    try {
      const response = await fetch("/api/target-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.get("title"),
          company: formData.get("company"),
          description: formData.get("description"),
        }),
      });
      const payload = await response.json() as { error?: string };

      if (response.ok) {
        setStatus("saved");
        setMessage("Target job saved to your account.");
      } else if (response.status === 503) {
        setStatus("demo");
        setMessage("Demo mode: the form is valid. Connect Supabase to persist this target job.");
      } else {
        setStatus("error");
        setMessage(payload.error ?? "Unable to save the target job. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Unable to reach the server. Please check your connection and try again.");
    }
  }

  return <form action={submit} className="space-y-5"><div className="grid gap-5 sm:grid-cols-2"><div><label className="label" htmlFor="title">Job title</label><input className="field" id="title" name="title" placeholder="AI Software Engineer Intern" required /></div><div><label className="label" htmlFor="company">Company</label><input className="field" id="company" name="company" placeholder="Company name" required /></div></div><div><label className="label" htmlFor="description">Full job description</label><textarea className="field min-h-64 resize-y" id="description" name="description" placeholder="Paste the responsibilities, requirements, and preferred qualifications here…" minLength={50} required /><div className="mt-2 flex justify-between text-xs text-[#8490a4]"><span>Tip: include the complete listing for a more accurate analysis.</span><span>Minimum 50 characters</span></div></div>{message && <p role={status === "error" ? "alert" : "status"} className={`rounded-xl p-4 text-sm font-semibold ${status === "error" ? "bg-[#fff0ef] text-[#a63c36]" : status === "demo" ? "bg-[#fff6df] text-[#866212]" : "bg-[#eaf8f4] text-[#167e61]"}`}>{message}</p>}<div className="flex justify-end"><button disabled={status === "saving"} className="btn btn-primary disabled:cursor-wait disabled:opacity-60">{status === "saving" ? "Saving…" : "Save target job"}</button></div></form>;
}
