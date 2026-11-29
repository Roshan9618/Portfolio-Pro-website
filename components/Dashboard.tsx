"use client";
import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, CartesianGrid, Legend } from "recharts";
const RANGES = [["today", "Today"], ["yesterday", "Yesterday"], ["7", "Last 7 days"], ["30", "Last 30 days"], ["90", "Last 90 days"], ["custom", "Custom"]];
const COL = ["#3b5bfd", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#64748b"];
const Box = ({ t, children }: any) => <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4"><h3 className="text-sm font-medium mb-3">{t}</h3><div className="h-56">{children}</div></div>;
const pct = (a: number, b: number) => (b ? `${a >= b ? "+" : ""}${Math.round(((a - b) / b) * 100)}% vs prev` : "no prev data");
const HBar = ({ data }: any) => data?.length ? <ResponsiveContainer><BarChart data={data} layout="vertical" margin={{ left: 20 }}><XAxis type="number" allowDecimals={false} /><YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="value" fill="#3b5bfd" /></BarChart></ResponsiveContainer> : <p className="text-sm text-slate-500">Abhi data nahi hai</p>;
const Pie1 = ({ data }: any) => data?.length ? <ResponsiveContainer><PieChart><Pie data={data} dataKey="value" nameKey="name" outerRadius={80} label>{data.map((_: any, i: number) => <Cell key={i} fill={COL[i % 6]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer> : <p className="text-sm text-slate-500">Abhi data nahi hai</p>;
export default function Dashboard({ full }: { full?: boolean }) {
  const [range, setRange] = useState("7"); const [from, setFrom] = useState(""); const [to, setTo] = useState(""); const [page, setPage] = useState(1); const [d, setD] = useState<any>(null);
  useEffect(() => { if (range === "custom" && (!from || !to)) return; fetch(`/api/admin/stats?range=${range}&from=${from}&to=${to}&page=${page}`).then((r) => r.json()).then(setD); }, [range, from, to, page]);
  const cards = d ? [
    ["Page views", d.cur.views, pct(d.cur.views, d.prev.views)], ["Unique visitors (est.)", d.cur.visitors, pct(d.cur.visitors, d.prev.visitors)], ["Sessions", d.cur.sessions, pct(d.cur.sessions, d.prev.sessions)],
    ["Avg session (sec)", d.avgDur, "where measurable"], ["Button/link clicks", d.cur.clicks, pct(d.cur.clicks, d.prev.clicks)], ["Contact inquiries", d.contacts, ""], ["Resume downloads", d.resume, ""],
    ["Project link clicks", d.projectClicks, ""], ["WhatsApp clicks", d.whatsapp, ""], ["Today visitors", d.today, ""], ["Weekly visitors", d.week, ""], ["Monthly visitors", d.month, ""],
  ] : [];
  const sh = full ? cards : cards.slice(0, 8);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {RANGES.map(([k, l]) => <button key={k} onClick={() => { setRange(k); setPage(1); }} className={`rounded-full border px-3 py-1 text-sm ${range === k ? "bg-primary text-white border-primary" : "border-slate-300 dark:border-slate-700"}`}>{l}</button>)}
        {range === "custom" && <><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="border rounded px-2 py-1 bg-transparent text-sm" /><input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="border rounded px-2 py-1 bg-transparent text-sm" /></>}
      </div>
      {!d ? <p>Loading...</p> : <>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">{sh.map(([l, v, p]: any) => <div key={l} className="rounded-xl border border-slate-200 dark:border-slate-800 p-4"><p className="text-xs text-slate-500">{l}</p><p className="text-3xl font-semibold">{v}</p><p className="text-xs text-slate-400">{p}</p></div>)}</div>
        <div className="grid lg:grid-cols-2 gap-4">
          <Box t="Visitors & page views over time"><ResponsiveContainer><AreaChart data={d.series}><CartesianGrid strokeDasharray="3 3" opacity={0.3} /><XAxis dataKey="d" /><YAxis allowDecimals={false} /><Tooltip /><Legend /><Area dataKey="views" stroke="#3b5bfd" fill="#3b5bfd33" /><Area dataKey="visitors" stroke="#14b8a6" fill="#14b8a633" /></AreaChart></ResponsiveContainer></Box>
          <Box t="Click activity"><ResponsiveContainer><BarChart data={d.series}><CartesianGrid strokeDasharray="3 3" opacity={0.3} /><XAxis dataKey="d" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="events" fill="#f59e0b" /></BarChart></ResponsiveContainer></Box>
          {full && <>
            <Box t="Contact submissions & resume downloads"><ResponsiveContainer><BarChart data={d.series}><XAxis dataKey="d" /><YAxis allowDecimals={false} /><Tooltip /><Legend /><Bar dataKey="contacts" fill="#8b5cf6" /><Bar dataKey="resume" fill="#ef4444" /></BarChart></ResponsiveContainer></Box>
            <Box t="Monthly traffic (last 12 months)"><ResponsiveContainer><BarChart data={d.monthly}><XAxis dataKey="d" /><YAxis allowDecimals={false} /><Tooltip /><Legend /><Bar dataKey="views" fill="#3b5bfd" /><Bar dataKey="visitors" fill="#14b8a6" /></BarChart></ResponsiveContainer></Box>
            <Box t="Devices"><Pie1 data={d.devices} /></Box><Box t="Browsers"><Pie1 data={d.browsers} /></Box>
            <Box t="Traffic sources"><HBar data={d.sources} /></Box><Box t="Most visited pages"><HBar data={d.pages} /></Box>
            <Box t="Most clicked buttons"><HBar data={d.buttons} /></Box><Box t="Top performing projects"><HBar data={d.projects} /></Box></>}
        </div>
        {full && <div className="mt-8 overflow-x-auto"><h3 className="font-medium mb-2">Visitor activity (anonymous)</h3>
          <table className="w-full text-sm"><thead><tr className="text-left text-slate-500"><th className="py-2">Visitor ID</th><th>Time</th><th>Page</th><th>Device</th><th>Browser</th><th>Source</th><th>Event</th></tr></thead>
            <tbody>{d.log.map((e: any, i: number) => <tr key={i} className="border-t border-slate-200 dark:border-slate-800"><td className="py-2 font-mono">{e.id}</td><td>{new Date(e.at).toLocaleString()}</td><td>{e.path}</td><td>{e.device}</td><td>{e.browser}</td><td>{e.source}</td><td>{e.type}{e.label ? `: ${e.label}` : ""}</td></tr>)}</tbody></table>
          <div className="flex gap-3 mt-3 text-sm"><button disabled={page < 2} onClick={() => setPage(page - 1)} className="border rounded px-3 py-1 disabled:opacity-40">Prev</button><span>Page {page} / {Math.max(1, Math.ceil(d.logTotal / 15))}</span><button disabled={page * 15 >= d.logTotal} onClick={() => setPage(page + 1)} className="border rounded px-3 py-1 disabled:opacity-40">Next</button></div></div>}
      </>}
    </div>
  );
}
