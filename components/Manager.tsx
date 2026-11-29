"use client";
import { useEffect, useState } from "react";
import type { F } from "@/lib/schema";
import { FieldInput } from "./Fields";
export default function Manager({ col, title, fields }: { col: string; title: string; fields: F[] }) {
  const [rows, setRows] = useState<any[]>([]); const [f, setF] = useState<any | null>(null); const [msg, setMsg] = useState("");
  const load = () => fetch(`/api/admin/c/${col}`).then((r) => r.json()).then(setRows);
  useEffect(() => { load(); }, [col]);
  async function save() {
    const id = f._id; const r = await fetch(`/api/admin/c/${col}${id ? "/" + id : ""}`, { method: id ? "PUT" : "POST", body: JSON.stringify(f) });
    if (r.ok) { setF(null); setMsg(""); load(); } else setMsg((await r.json()).error || "Error");
  }
  async function del(id: string) { if (confirm("Delete karna hai?")) { await fetch(`/api/admin/c/${col}/${id}`, { method: "DELETE" }); load(); } }
  const blank = () => setF(Object.fromEntries(fields.map((x) => [x.n, x.t === "num" ? 0 : x.t === "bool" ? col === "posts" : x.t === "tags" ? "" : ""])));
  return (
    <div>
      <div className="flex justify-between items-center mb-6"><h1 className="text-2xl font-semibold">{title}</h1><button onClick={blank} className="rounded bg-primary text-white px-4 py-2 text-sm">Add new</button></div>
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
        {!rows.length && <p className="p-4 text-sm text-slate-500">Abhi kuch nahi hai. "Add new" dabao.</p>}
        {rows.map((r) => (
          <div key={r._id} className="flex items-center justify-between p-3 text-sm">
            <span>{r[fields[0].n]} <span className="text-slate-500">{r[fields[1]?.n] && typeof r[fields[1].n] !== "object" ? `· ${String(r[fields[1].n]).slice(0, 40)}` : ""}</span></span>
            <span className="flex gap-3"><button onClick={() => setF(r)} className="text-primary">Edit</button><button onClick={() => del(r._id)} className="text-red-500">Delete</button></span>
          </div>))}
      </div>
      {f && (
        <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center p-4" onClick={() => setF(null)}>
          <div className="w-full max-w-lg max-h-[90vh] overflow-auto rounded-xl bg-white dark:bg-slate-900 p-6 space-y-3" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-semibold">{f._id ? "Edit" : "New"} {title}</h2>
            {fields.map((x) => <FieldInput key={x.n} f={x} v={f[x.n]} set={(v) => setF({ ...f, [x.n]: v })} />)}
            {msg && <p className="text-red-500 text-sm">{msg}</p>}
            <div className="flex gap-2 pt-2"><button onClick={save} className="rounded bg-primary text-white px-4 py-2 text-sm">Save changes</button><button onClick={() => setF(null)} className="rounded border px-4 py-2 text-sm">Cancel</button></div>
          </div>
        </div>)}
    </div>
  );
}
