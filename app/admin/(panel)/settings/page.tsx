"use client";
import { useEffect, useState } from "react";
import { SETTINGS } from "@/lib/schema";
import { FieldInput } from "@/components/Fields";
export default function SettingsPage() {
  const [s, setS] = useState<any>(null); const [msg, setMsg] = useState(""); const [pw, setPw] = useState({ current: "", next: "" }); const [pm, setPm] = useState("");
  useEffect(() => { fetch("/api/admin/settings").then((r) => r.json()).then(setS); }, []);
  if (!s) return <p>Loading...</p>;
  const groups = Array.from(new Set(SETTINGS.map((f) => f.g!)));
  async function save() { const r = await fetch("/api/admin/settings", { method: "PUT", body: JSON.stringify(s) }); setMsg(r.ok ? "Saved" : (await r.json()).error); }
  async function chPw() { const r = await fetch("/api/admin/password", { method: "POST", body: JSON.stringify(pw) }); setPm(r.ok ? "Password changed" : (await r.json()).error); }
  return (
    <div className="max-w-2xl space-y-8"><h1 className="text-2xl font-semibold">Settings</h1>
      {groups.map((g) => (
        <div key={g} className={`rounded-xl border p-4 space-y-3 ${g.startsWith("Meta") ? "border-primary" : "border-slate-200 dark:border-slate-800"}`}>
          <h2 className="font-semibold">{g}</h2>
          {g.startsWith("Meta") && <p className="text-sm text-slate-500">Apne Meta Ads account ka Pixel ID yaha daalo aur enable karo. Save karte hi website par Pixel chalu (visitor ke consent ke baad). Ads chalane ke baad Events Manager me PageView/Lead events dikhenge.</p>}
          {SETTINGS.filter((f) => f.g === g).map((f) => <FieldInput key={f.n} f={f} v={s[f.n]} set={(v) => setS({ ...s, [f.n]: v })} />)}
        </div>))}
      <div className="flex items-center gap-3"><button onClick={save} className="rounded bg-primary text-white px-5 py-2">Save changes</button><span className="text-sm">{msg}</span></div>
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"><h2 className="font-semibold">Change password</h2>
        <input type="password" placeholder="Current password" className="w-full border rounded px-3 py-2 bg-transparent text-sm" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} />
        <input type="password" placeholder="New password (8+ chars)" className="w-full border rounded px-3 py-2 bg-transparent text-sm" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
        <button onClick={chPw} className="rounded border px-4 py-2 text-sm">Update password</button> <span className="text-sm">{pm}</span></div>
    </div>
  );
}
