import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/lib/mongodb";
import { signToken, COOKIE } from "@/lib/auth";
export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}));
  const db = await getDb();
  const user = await db.collection("admin_users").findOne({ email: String(email || "").toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password || ""), user.passwordHash)))
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await signToken(user.email), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 604800 });
  return res;
}
