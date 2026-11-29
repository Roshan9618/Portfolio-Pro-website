import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
export async function GET(req: NextRequest) {
  const u = req.nextUrl.searchParams, r = u.get("range") || "7", page = Math.max(1, Number(u.get("page")) || 1);
  const now = new Date(), sod = (d: Date) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  let from: Date, to = new Date(now.getTime() + 1);
  if (r === "today") from = sod(now);
  else if (r === "yesterday") { to = sod(now); from = new Date(to.getTime() - 864e5); }
  else if (r === "custom") { from = new Date(u.get("from") || now); to = new Date(new Date(u.get("to") || now).getTime() + 864e5); }
  else from = new Date(sod(now).getTime() - ((Number(r) || 7) - 1) * 864e5);
  if (isNaN(+from) || isNaN(+to)) return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  const pf = new Date(from.getTime() - (to.getTime() - from.getTime()));
  const db = await getDb(), ev = db.collection("analytics_events");
  const mt = (a: Date, b: Date) => ({ createdAt: { $gte: a, $lt: b } }), M = mt(from, to);
  const summary = async (a: Date, b: Date) => {
    const m = mt(a, b);
    const [views, visitors, sessions, clicks] = await Promise.all([
      ev.countDocuments({ ...m, type: "page_view" }), ev.distinct("vid", m).then((x) => x.length),
      ev.distinct("sid", m).then((x) => x.length), ev.countDocuments({ ...m, type: { $nin: ["page_view", "project_view", "blog_view"] } }),
    ]);
    return { views, visitors, sessions, clicks };
  };
  const grp = (match: any, key: any) => ev.aggregate([{ $match: match }, { $group: { _id: key, value: { $sum: 1 } } }, { $sort: { value: -1 } }, { $limit: 8 }, { $project: { _id: 0, name: { $ifNull: ["$_id", "unknown"] }, value: 1 } }]).toArray();
  const cnt = (t: string) => (types: any[]) => types.find((x) => x._id === t)?.n || 0;
  const monthAgo = new Date(now.getTime() - 365 * 864e5);
  const [cur, prev, types, series, monthly, devices, browsers, sources, pages, buttons, projects, dur, log, logTotal, contacts, today, week, month] = await Promise.all([
    summary(from, to), summary(pf, from),
    ev.aggregate([{ $match: M }, { $group: { _id: "$type", n: { $sum: 1 } } }]).toArray(),
    ev.aggregate([{ $match: M }, { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, views: { $sum: { $cond: [{ $eq: ["$type", "page_view"] }, 1, 0] } }, events: { $sum: { $cond: [{ $in: ["$type", ["page_view", "project_view", "blog_view"]] }, 0, 1] } }, contacts: { $sum: { $cond: [{ $eq: ["$type", "contact_submit"] }, 1, 0] } }, resume: { $sum: { $cond: [{ $eq: ["$type", "resume_download"] }, 1, 0] } }, v: { $addToSet: "$vid" } } }, { $sort: { _id: 1 } }]).toArray(),
    ev.aggregate([{ $match: { createdAt: { $gte: monthAgo }, type: "page_view" } }, { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } }, views: { $sum: 1 }, v: { $addToSet: "$vid" } } }, { $sort: { _id: 1 } }]).toArray(),
    grp({ ...M, type: "page_view" }, "$device"), grp({ ...M, type: "page_view" }, "$browser"), grp({ ...M, type: "page_view" }, "$source"), grp({ ...M, type: "page_view" }, "$path"),
    grp({ ...M, type: { $nin: ["page_view", "project_view", "blog_view"] } }, { $ifNull: ["$meta.label", "$type"] }),
    grp({ ...M, type: "project_view" }, "$meta.title"),
    ev.aggregate([{ $match: M }, { $group: { _id: "$sid", a: { $min: "$createdAt" }, b: { $max: "$createdAt" } } }, { $project: { d: { $subtract: ["$b", "$a"] } } }, { $match: { d: { $gt: 0 } } }, { $group: { _id: null, avg: { $avg: "$d" } } }]).toArray(),
    ev.find(M).sort({ createdAt: -1 }).skip((page - 1) * 15).limit(15).toArray(), ev.countDocuments(M),
    db.collection("messages").countDocuments(M),
    ev.distinct("vid", { createdAt: { $gte: sod(now) } }).then((x) => x.length),
    ev.distinct("vid", { createdAt: { $gte: new Date(now.getTime() - 7 * 864e5) } }).then((x) => x.length),
    ev.distinct("vid", { createdAt: { $gte: new Date(now.getTime() - 30 * 864e5) } }).then((x) => x.length),
  ]);
  return NextResponse.json({
    cur, prev, contacts, today, week, month, avgDur: Math.round((dur[0]?.avg || 0) / 1000),
    resume: cnt("resume_download")(types), whatsapp: cnt("whatsapp_click")(types), projectClicks: cnt("external_click")(types) + cnt("project_view")(types),
    series: series.map((s: any) => ({ d: s._id.slice(5), views: s.views, events: s.events, contacts: s.contacts, resume: s.resume, visitors: s.v.length })),
    monthly: monthly.map((s: any) => ({ d: s._id, views: s.views, visitors: s.v.length })),
    devices, browsers, sources, pages, buttons, projects,
    log: log.map((e: any) => ({ id: String(e.vid).slice(0, 8), at: e.createdAt, path: e.path, device: e.device, browser: e.browser, source: e.source, type: e.type, label: e.meta?.label || e.meta?.title || "" })), logTotal,
  });
}
