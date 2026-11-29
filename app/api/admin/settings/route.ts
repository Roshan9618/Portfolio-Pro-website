import { NextRequest, NextResponse } from "next/server";
import { getDb, getSettings } from "@/lib/mongodb";
import { SETTINGS, clean } from "@/lib/schema";
export async function GET() { return NextResponse.json(await getSettings()); }
export async function PUT(req: NextRequest) {
  const d = clean(SETTINGS, await req.json().catch(() => ({})));
  if (d.metaPixelId && !/^\d{10,20}$/.test(d.metaPixelId)) return NextResponse.json({ error: "Pixel ID sirf numbers hote hain (15-16 digits)" }, { status: 400 });
  for (const k of ["primary", "secondary"]) if (d[k] && !/^#[0-9a-fA-F]{6}$/.test(d[k])) return NextResponse.json({ error: "Invalid color" }, { status: 400 });
  await (await getDb()).collection("settings").updateOne({ key: "site" }, { $set: { ...d, key: "site" } }, { upsert: true });
  return NextResponse.json({ ok: true });
}
