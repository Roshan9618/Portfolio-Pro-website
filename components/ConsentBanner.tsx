"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
export default function ConsentBanner() {
  const p = usePathname(); const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem("consent")); }, []);
  if (!show || p.startsWith("/admin")) return null;
  const set = (v: string) => { localStorage.setItem("consent", v); setShow(false); window.dispatchEvent(new Event("consent-change")); };
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed bottom-4 left-4 right-4 md:left-auto md:max-w-sm z-50 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-xl text-sm">
      <p className="mb-3">Hum anonymous analytics aur ad measurement (Meta Pixel) use karte hain. Aap allow karte ho?</p>
      <div className="flex gap-2"><button onClick={() => set("yes")} className="rounded bg-primary text-white px-3 py-1.5">Accept</button><button onClick={() => set("no")} className="rounded border px-3 py-1.5">Decline</button></div>
    </div>
  );
}
