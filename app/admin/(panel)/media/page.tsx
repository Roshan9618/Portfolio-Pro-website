"use client";
import { useEffect, useState } from "react";
export default function Media() {
  const [items, setItems] = useState<any[]>([]); const [msg, setMsg] = useState("");
  const load = () => fetch("/api/admin/media").then((r) => r.json()).then(setItems);
  useEffect(() => { load(); }, []);
  async function up(f?: File) { if (!f) return; const fd = new FormData(); fd.append("file", f); const r = await fetch("/api/admin/media", { method: "POST", body: fd }); setMsg(r.ok ? "Uploaded" : (await r.json()).error); load(); }
  async function del(id: string) { if (confirm("Delete image?")) { await fetch(`/api/admin/media?id=${id}`, { method: "DELETE" }); load(); } }
  return (
    <div><h1 className="text-2xl font-semibold mb-4">Media library</h1>
      <input type="file" accept="image/*" onChange={(e) => up(e.target.files?.[0])} /> <span className="text-sm">{msg}</span>
      <p className="text-xs text-slate-500 mt-1">Max 3MB per image. Uploaded image ka URL copy karke kisi bhi field me use kar sakte ho.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">{items.map((m) => <div key={m.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-xs"><img src={m.url} alt={m.name} className="aspect-video object-cover w-full rounded" /><p className="truncate mt-1">{m.name}</p>
        <div className="flex gap-3 mt-1"><button className="text-primary" onClick={() => { navigator.clipboard.writeText(location.origin + m.url); setMsg("URL copied"); }}>Copy URL</button><button className="text-red-500" onClick={() => del(m.id)}>Delete</button></div></div>)}</div></div>
  );
}
