import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/lib/mongodb";
import { verifyToken, COOKIE } from "@/lib/auth";
export async function POST(req: NextRequest) {
  const t: any = await verifyToken(req.cookies.get(COOKIE)?.value);
  const { current, next } = await req.json().catch(() => ({}));
  if (!t || String(next || "").length < 8) return NextResponse.json({ error: "Naya password kam se kam 8 characters ka ho" }, { status: 400 });
  const col = (await getDb()).collection("admin_users"); const u: any = await col.findOne({ email: t.email });
  if (!u || !(await bcrypt.compare(String(current), u.passwordHash))) return NextResponse.json({ error: "Current password galat hai" }, { status: 400 });
  await col.updateOne({ email: t.email }, { $set: { passwordHash: await bcrypt.hash(next, 12) } });
  return NextResponse.json({ ok: true });
}
