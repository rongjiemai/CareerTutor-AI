"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "demo" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setStatus("saving"); setMessage("");
    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: formData.get("fullName"), headline: formData.get("headline") }),
      });
      const payload = await response.json() as { error?: string };
      if (response.ok) { setStatus("saved"); setMessage("Profile changes saved."); }
      else if (response.status === 503) { setStatus("demo"); setMessage("Demo mode: connect Supabase to save profile changes."); }
      else { setStatus("error"); setMessage(payload.error ?? "Unable to save profile changes."); }
    } catch { setStatus("error"); setMessage("Unable to reach the server. Please try again."); }
  }

  return <div className="mx-auto max-w-4xl"><p className="text-sm font-bold text-[#4f6df5]">Account</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight">Settings</h1><p className="mt-2 text-[#68738a]">Manage the profile details that shape your CareerTutor experience.</p><section className="card mt-8 p-5 sm:p-8"><div className="border-b border-[#e4e8ef] pb-6"><h2 className="text-xl font-extrabold">Profile</h2><p className="mt-1 text-sm text-[#68738a]">These details stay private to your account.</p></div><form action={submit} className="mt-6 space-y-5"><div><label className="label" htmlFor="full-name">Full name</label><input className="field" id="full-name" name="fullName" placeholder="Your name" maxLength={120} autoComplete="name" /></div><div><label className="label" htmlFor="headline">Career headline</label><input className="field" id="headline" name="headline" placeholder="CS student pursuing applied AI roles" maxLength={180} /></div>{message && <p role={status === "error" ? "alert" : "status"} className={`rounded-xl p-4 text-sm font-semibold ${status === "error" ? "bg-[#fff0ef] text-[#a63c36]" : status === "demo" ? "bg-[#fff6df] text-[#866212]" : "bg-[#eaf8f4] text-[#167e61]"}`}>{message}</p>}<div className="flex justify-end"><button disabled={status === "saving"} className="btn btn-primary disabled:opacity-60">{status === "saving" ? "Saving…" : "Save changes"}</button></div></form></section></div>;
}
