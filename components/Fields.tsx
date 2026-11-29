"use client";
import { useState } from "react";
import type { F } from "@/lib/schema";
const c = "w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm";
export function FieldInput({ f, v, set }: { f: F; v: any; set: (x: any) => void }) {
  const [busy, setBusy] = useState(false);
  async function up(file?: File) {
    if (!file) return; setBusy(true);
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/admin/media", { method: "POST", body: fd }); const j = await r.json();
    if (r.ok) set(j.url); else alert(j.error); setBusy(false);
  }
  return (
    <label className="block text-sm">
      <span className="block mb-1 text-slate-500">{f.l}</span>
      {f.t === "area" ? <textarea rows={4} className={c} value={v ?? ""} onChange={(e) => set(e.target.value)} />
        : f.t === "bool" ? <input type="checkbox" checked={!!v} onChange={(e) => set(e.target.checked)} />
        : f.t === "num" ? <input type="number" className={c} value={v ?? 0} onChange={(e) => set(e.target.value)} />
        : f.t === "tags" ? <input className={c} value={Array.isArray(v) ? v.join(", ") : v ?? ""} onChange={(e) => set(e.target.value)} />
        : f.t === "date" ? <input type="datetime-local" className={c} value={v ?? ""} onChange={(e) => set(e.target.value)} />
        : f.t === "color" ? <input type="color" value={v || "#000000"} onChange={(e) => set(e.target.value)} />
        : f.t === "sel" ? <select className={c} value={v} onChange={(e) => set(e.target.value)}>{f.o!.map((o) => <option key={o}>{o}</option>)}</select>
        : f.t === "img" ? (<div className="space-y-2">{v && <img src={v} alt="" className="h-20 rounded" />}<input className={c} value={v ?? ""} onChange={(e) => set(e.target.value)} placeholder="Image URL ya upload karo" />
            <input type="file" accept="image/*" onChange={(e) => up(e.target.files?.[0])} />{busy && <span> Uploading...</span>}</div>)
        : <input className={c} value={v ?? ""} onChange={(e) => set(e.target.value)} />}
    </label>
  );
}
