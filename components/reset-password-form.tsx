"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function ResetPasswordForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    const password = String(formData.get("password"));
    const confirmation = String(formData.get("confirmation"));
    if (password !== confirmation) { setMessage("The passwords do not match."); return; }
    const supabase = createClient();
    if (!supabase) { setMessage("Supabase is not configured."); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { setMessage(error.message); setLoading(false); return; }
    router.push("/dashboard");
  }

  return <form action={submit} className="mt-8 space-y-5"><div><label className="label" htmlFor="new-password">New password</label><input className="field" id="new-password" name="password" type="password" minLength={8} autoComplete="new-password" required /></div><div><label className="label" htmlFor="confirmation">Confirm password</label><input className="field" id="confirmation" name="confirmation" type="password" minLength={8} autoComplete="new-password" required /></div>{message && <p role="alert" className="rounded-xl bg-[#fff0ef] p-3 text-sm text-[#a63c36]">{message}</p>}<button disabled={loading} className="btn btn-primary w-full disabled:opacity-60">{loading ? "Updating…" : "Update password"}</button></form>;
}
