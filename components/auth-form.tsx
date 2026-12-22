"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function AuthForm({ mode, nextPath = "/dashboard" }: { mode: "login" | "signup"; nextPath?: string }) {
  const router = useRouter();
  const safeNext = nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/dashboard";
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setLoading(true); setMessage("");
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const supabase = createClient();
    if (!supabase) {
      setMessage("Demo mode: connect Supabase using .env.local to enable authentication."); setLoading(false); return;
    }
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}` } });
    if (result.error) setMessage(result.error.message);
    else if (mode === "login") router.push(safeNext);
    else setMessage("Check your email to confirm your account.");
    setLoading(false);
  }

  return (
    <form action={submit} className="mt-8 space-y-5">
      <div><label className="label" htmlFor="email">Email address</label><input className="field" id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
      <div><div className="flex justify-between"><label className="label" htmlFor="password">Password</label>{mode === "login" && <Link href="/forgot-password" className="text-xs font-bold text-[#665be4]">Forgot password?</Link>}</div><input className="field" id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} placeholder="At least 8 characters" required /></div>
      {message && <p role="status" className="rounded-xl bg-[#f1f3ff] p-3 text-sm text-[#44569f]">{message}</p>}
      <button disabled={loading} className="btn btn-primary w-full disabled:opacity-60">{loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}</button>
      <p className="text-center text-sm text-[#68738a]">{mode === "login" ? "New to CareerTutor? " : "Already have an account? "}<Link className="font-extrabold text-[#665be4]" href={`${mode === "login" ? "/signup" : "/login"}?next=${encodeURIComponent(safeNext)}`}>{mode === "login" ? "Create an account" : "Log in"}</Link></p>
    </form>
  );
}
