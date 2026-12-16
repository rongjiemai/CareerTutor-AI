"use client";

import { DragEvent, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function ResumeUploader() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [state, setState] = useState<"idle" | "ready" | "uploading" | "uploaded" | "demo">("idle");
  const [error, setError] = useState("");

  function choose(next?: File) {
    if (!next) return;
    const valid = next.type === "application/pdf" || next.name.toLowerCase().endsWith(".docx");
    if (!valid) { setError("Please choose a PDF or DOCX file."); return; }
    if (next.size > 10 * 1024 * 1024) { setError("The selected file is larger than 10 MB."); return; }
    setError("");
    setFile(next); setState("ready");
  }
  function drop(event: DragEvent) { event.preventDefault(); setDragging(false); choose(event.dataTransfer.files[0]); }

  async function upload() {
    if (!file) return;
    const supabase = createClient();
    if (!supabase) { setState("demo"); return; }
    setState("uploading"); setError("");

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) { setState("ready"); setError("Please sign in before uploading your resume."); return; }

    const extension = file.name.toLowerCase().endsWith(".docx") ? "docx" : "pdf";
    const storagePath = `${user.id}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("resumes").upload(storagePath, file, { contentType: file.type, upsert: false });
    if (uploadError) { setState("ready"); setError(uploadError.message); return; }

    const response = await fetch("/api/resumes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileName: file.name, storagePath }),
    });
    if (!response.ok) {
      await supabase.storage.from("resumes").remove([storagePath]);
      const payload = await response.json() as { error?: string };
      setState("ready"); setError(payload.error ?? "Unable to save the resume record."); return;
    }
    setState("uploaded");
  }

  return <div><button type="button" onClick={()=>input.current?.click()} onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={drop} className={`grid min-h-64 w-full place-items-center rounded-2xl border-2 border-dashed p-8 text-center transition ${dragging ? "border-[#4f6df5] bg-[#f1f3ff]" : "border-[#cdd5e2] bg-[#fafbfc] hover:border-[#4f6df5]"}`}><span><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eef0ff] text-2xl text-[#4f6df5]">⇧</span><strong className="mt-5 block text-lg">Drop your resume here</strong><span className="mt-2 block text-sm text-[#68738a]">or click to browse · PDF or DOCX · up to 10 MB</span></span></button><input ref={input} className="hidden" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={e=>choose(e.target.files?.[0])} />{error && <p role="alert" className="mt-4 rounded-xl bg-[#fff0ef] p-4 text-sm font-semibold text-[#a63c36]">{error}</p>}{file && <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#dfe5ee] bg-white p-4 sm:flex-row sm:items-center"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef0ff] text-xs font-black text-[#4f6df5]">{file.name.endsWith(".pdf") ? "PDF" : "DOCX"}</span><div className="min-w-0 flex-1"><p className="truncate font-extrabold">{file.name}</p><p className="text-sm text-[#68738a]">{(file.size / 1024 / 1024).toFixed(2)} MB · {state === "uploading" ? "Uploading…" : state === "uploaded" ? "Stored securely" : "Ready to upload"}</p></div><button type="button" disabled={state === "uploading"} className="text-sm font-bold text-[#68738a] disabled:opacity-50" onClick={()=>{setFile(null);setState("idle")}}>Remove</button><button type="button" disabled={state === "uploading" || state === "uploaded"} className="btn btn-primary min-h-10 px-4 text-sm disabled:opacity-60" onClick={upload}>{state === "uploading" ? "Uploading…" : state === "uploaded" ? "Uploaded ✓" : "Upload resume"}</button></div>} {state === "uploaded" && <p role="status" className="mt-4 rounded-xl bg-[#eaf8f4] p-4 text-sm font-semibold text-[#167e61]">Resume stored securely. AI parsing remains intentionally disabled in Phase 1.</p>}{state === "demo" && <p role="status" className="mt-4 rounded-xl bg-[#fff6df] p-4 text-sm font-semibold text-[#866212]">Demo mode: the file is valid. Connect Supabase to store it securely.</p>}</div>;
}
