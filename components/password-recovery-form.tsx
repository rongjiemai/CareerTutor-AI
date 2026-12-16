"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function PasswordRecoveryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    const supabase = createClient();
    if (!supabase) { setStatus("error"); setMessage("Connect Supabase before requesting a password reset."); return; }
    setStatus("loading");
    const email = String(formData.get("email"));
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) { setStatus("error"); setMessage(error.message); return; }
    setStatus("sent"); setMessage("Check your email for a secure password reset link.");
  }

  return <form action={submit} className="mt-8 space-y-5"><div><label className="label" htmlFor="recovery-email">Email address</label><input className="field" id="recovery-email" name="email" type="email" autoComplete="email" required /></div>{message && <p role={status === "error" ? "alert" : "status"} className={`rounded-xl p-3 text-sm ${status === "error" ? "bg-[#fff0ef] text-[#a63c36]" : "bg-[#eaf8f4] text-[#167e61]"}`}>{message}</p>}<button disabled={status === "loading" || status === "sent"} className="btn btn-primary w-full disabled:opacity-60">{status === "loading" ? "Sending…" : status === "sent" ? "Email sent" : "Send reset link"}</button></form>;
}
