"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";
export default function TrackOnView({ type, meta }: { type: string; meta: Record<string, string> }) {
  useEffect(() => { const f = () => track(type, meta); f(); window.addEventListener("consent-change", f); return () => window.removeEventListener("consent-change", f); }, []);
  return null;
}
