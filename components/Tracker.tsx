"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";
export default function Tracker() {
  const p = usePathname(); const [ok, setOk] = useState(false);
  useEffect(() => { const f = () => setOk(localStorage.getItem("consent") === "yes"); f(); window.addEventListener("consent-change", f); return () => window.removeEventListener("consent-change", f); }, []);
  useEffect(() => { if (ok && !p.startsWith("/admin")) track("page_view"); }, [p, ok]);
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-track]") as HTMLElement | null;
      if (el) track(el.dataset.track!, { label: el.dataset.label || el.textContent?.trim().slice(0, 40) || "" });
    };
    document.addEventListener("click", h); return () => document.removeEventListener("click", h);
  }, []);
  return null;
}
