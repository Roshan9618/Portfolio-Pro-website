"use client";
import { useState } from "react";
import { track } from "@/lib/track";
export default function ContactForm() {
  const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; setSt("busy");
    const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (r.ok) { setSt("ok"); form.reset(); track("contact_submit"); } else { setErr((await r.json()).error || "Failed"); setSt("err"); }
  }
  const c = "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2";
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="name" required placeholder="Your name" className={c} aria-label="Name" />
      <input name="email" type="email" required placeholder="Email" className={c} aria-label="Email" />
      <input name="phone" placeholder="Phone (optional)" className={c} aria-label="Phone" />
      <textarea name="message" required rows={5} placeholder="Tell me about your project" className={c} aria-label="Message" />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button disabled={st === "busy"} className="rounded-lg bg-primary text-white px-5 py-2.5 disabled:opacity-60">{st === "busy" ? "Sending..." : "Send message"}</button>
      {st === "ok" && <p role="status" className="text-green-600">Message bhej diya gaya. Main jaldi reply karunga.</p>}
      {st === "err" && <p role="alert" className="text-red-500">{err}</p>}
    </form>
  );
}
