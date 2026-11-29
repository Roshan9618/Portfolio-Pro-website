import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { SCHEMA, clean, slugify } from "@/lib/schema";
export async function PUT(req: NextRequest, { params }: { params: { col: string; id: string } }) {
  const s = SCHEMA[params.col]; if (!s || !ObjectId.isValid(params.id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const d = clean(s.fields, await req.json().catch(() => ({})));
  if (s.fields.some((f) => f.n === "slug") && !d.slug) d.slug = slugify(d.title || "");
  await (await getDb()).collection(params.col).updateOne({ _id: new ObjectId(params.id) }, { $set: d });
  return NextResponse.json({ ok: true });
}
export async function DELETE(_: NextRequest, { params }: { params: { col: string; id: string } }) {
  if (!SCHEMA[params.col] || !ObjectId.isValid(params.id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await (await getDb()).collection(params.col).deleteOne({ _id: new ObjectId(params.id) });
  return NextResponse.json({ ok: true });
}
