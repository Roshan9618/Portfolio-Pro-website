"use client";
import { useState } from "react";
export default function Login() {
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const r = await fetch("/api/admin/login", { method: "POST", body: JSON.stringify(Object.fromEntries(f)) });
    if (r.ok) location.href = "/admin"; else { setErr((await r.json()).error); setBusy(false); }
  }
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
        <h1 className="text-xl font-semibold">Admin login</h1>
        <input name="email" type="email" required placeholder="Email" className="w-full rounded border px-3 py-2 bg-transparent" />
        <input name="password" type="password" required placeholder="Password" className="w-full rounded border px-3 py-2 bg-transparent" />
        {err && <p className="text-sm text-red-500">{err}</p>}
        <button disabled={busy} className="w-full rounded bg-primary text-white py-2 disabled:opacity-60">{busy ? "Logging in..." : "Log in"}</button>
      </form>
    </main>
  );
}
