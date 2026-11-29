import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  if (!ObjectId.isValid(params.id)) return new NextResponse("Not found", { status: 404 });
  const m: any = await (await getDb()).collection("media").findOne({ _id: new ObjectId(params.id) });
  if (!m) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(m.data.buffer, { headers: { "Content-Type": m.type, "Cache-Control": "public, max-age=31536000, immutable" } });
}
