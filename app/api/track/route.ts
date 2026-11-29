import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
const schema = z.object({
  type: z.string().max(40), vid: z.string().max(60), sid: z.string().max(60),
  path: z.string().max(200), ref: z.string().max(300).optional(), meta: z.record(z.string().max(200)).optional(),
});
const device = (ua: string) => (/ipad|tablet/i.test(ua) ? "tablet" : /mobile|android|iphone/i.test(ua) ? "mobile" : "desktop");
const browser = (ua: string) => (/edg/i.test(ua) ? "Edge" : /chrome/i.test(ua) ? "Chrome" : /safari/i.test(ua) ? "Safari" : /firefox/i.test(ua) ? "Firefox" : "Other");
export async function POST(req: NextRequest) {
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ ok: false }, { status: 400 });
  const d = p.data; const ua = req.headers.get("user-agent") || "";
  let source = "direct"; try { if (d.ref) { const h = new URL(d.ref).hostname; if (h !== req.nextUrl.hostname) source = h; } } catch {}
  await (await getDb()).collection("analytics_events").insertOne({ ...d, device: device(ua), browser: browser(ua), source, createdAt: new Date() });
  return NextResponse.json({ ok: true });
}
