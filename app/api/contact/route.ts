import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
const hits = new Map<string, number[]>();
const schema = z.object({ name: z.string().min(2).max(80), email: z.string().email().max(120), phone: z.string().max(30).optional(), message: z.string().min(10, "Message kam se kam 10 characters ka ho").max(3000), website: z.string().optional() });
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "x"; const now = Date.now();
  const h = (hits.get(ip) || []).filter((t) => now - t < 600000);
  if (h.length >= 5) return NextResponse.json({ error: "Bahut zyada requests, baad me try karo" }, { status: 429 });
  hits.set(ip, [...h, now]);
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0].message }, { status: 400 });
  if (p.data.website) return NextResponse.json({ ok: true });
  const { website, ...d } = p.data;
  await (await getDb()).collection("messages").insertOne({ ...d, read: false, important: false, createdAt: new Date() });
  return NextResponse.json({ ok: true });
}
