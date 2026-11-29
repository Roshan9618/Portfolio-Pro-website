"use client";
import { useEffect, useState } from "react";
export default function Messages() {
  const [rows, setRows] = useState<any[]>([]); const [q, setQ] = useState(""); const [day, setDay] = useState(""); const [open, setOpen] = useState<any>(null);
  const load = () => fetch("/api/admin/c/messages").then((r) => r.json()).then((x) => setRows(x.sort((a: any, b: any) => +new Date(b.createdAt) - +new Date(a.createdAt))));
  useEffect(() => { load(); }, []);
  const upd = async (m: any, p: any) => { await fetch(`/api/admin/c/messages/${m._id}`, { method: "PUT", body: JSON.stringify({ ...m, ...p }) }); load(); setOpen({ ...m, ...p }); };
  const del = async (m: any) => { if (confirm("Delete?")) { await fetch(`/api/admin/c/messages/${m._id}`, { method: "DELETE" }); setOpen(null); load(); } };
  const list = rows.filter((m) => (!q || `${m.name} ${m.email} ${m.message}`.toLowerCase().includes(q.toLowerCase())) && (!day || String(m.createdAt).startsWith(day)));
  return (
    <div><h1 className="text-2xl font-semibold mb-4">Contact inquiries</h1>
      <div className="flex gap-2 mb-4"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="border rounded px-3 py-2 bg-transparent text-sm" /><input type="date" value={day} onChange={(e) => setDay(e.target.value)} className="border rounded px-3 py-2 bg-transparent text-sm" /></div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
          {!list.length && <p className="p-4 text-sm text-slate-500">Koi message nahi.</p>}
          {list.map((m) => <button key={m._id} onClick={() => { setOpen(m); if (!m.read) upd(m, { read: true }); }} className="block w-full text-left p-3 text-sm"><span className={m.read ? "" : "font-bold"}>{m.important ? "★ " : ""}{m.name}</span> <span className="text-slate-500">· {new Date(m.createdAt).toLocaleDateString()}</span><p className="text-slate-500 truncate">{m.message}</p></button>)}
        </div>
        {open && <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-2"><p><b>{open.name}</b> · {open.email} {open.phone && `· ${open.phone}`}</p><p className="whitespace-pre-line">{open.message}</p>
          <div className="flex gap-3 pt-2"><button className="text-primary" onClick={() => upd(open, { important: !open.important })}>{open.important ? "Unmark important" : "Mark important"}</button><button className="text-primary" onClick={() => upd(open, { read: !open.read })}>{open.read ? "Mark unread" : "Mark read"}</button><button className="text-red-500" onClick={() => del(open)}>Delete</button></div></div>}
      </div></div>
  );
}
