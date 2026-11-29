import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
export async function GET() {
  const r = await (await getDb()).collection("media").find({}, { projection: { data: 0 } }).sort({ createdAt: -1 }).toArray();
  return NextResponse.json(r.map((m: any) => ({ id: String(m._id), name: m.name, url: "/api/media/" + m._id, size: m.size })));
}
export async function POST(req: NextRequest) {
  const f = (await req.formData()).get("file") as File | null;
  if (!f || !f.type.startsWith("image/")) return NextResponse.json({ error: "Sirf image upload karo" }, { status: 400 });
  if (f.size > 3_000_000) return NextResponse.json({ error: "Max 3MB" }, { status: 400 });
  const r = await (await getDb()).collection("media").insertOne({ name: f.name, type: f.type, size: f.size, data: Buffer.from(await f.arrayBuffer()), createdAt: new Date() });
  return NextResponse.json({ url: "/api/media/" + r.insertedId });
}
export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") || "";
  if (ObjectId.isValid(id)) await (await getDb()).collection("media").deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}
