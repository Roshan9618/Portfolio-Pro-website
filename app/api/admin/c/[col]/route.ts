import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { SCHEMA, clean, slugify } from "@/lib/schema";
export async function GET(_: NextRequest, { params }: { params: { col: string } }) {
  if (!SCHEMA[params.col]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const r = await (await getDb()).collection(params.col).find().sort({ order: 1, createdAt: -1 }).toArray();
  return NextResponse.json(r);
}
export async function POST(req: NextRequest, { params }: { params: { col: string } }) {
  const s = SCHEMA[params.col]; if (!s || s.hidden) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const d = clean(s.fields, await req.json().catch(() => ({})));
  if (s.fields.some((f) => f.n === "slug") && !d.slug) d.slug = slugify(d.title || "");
  await (await getDb()).collection(params.col).insertOne({ ...d, createdAt: new Date() });
  return NextResponse.json({ ok: true });
}
