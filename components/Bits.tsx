"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 1.5, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); } }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}
export function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div><div className="flex justify-between text-sm mb-1"><span>{name}</span><span>{level}%</span></div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"><motion.div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" initial={{ width: 0 }} whileInView={{ width: level + "%" }} viewport={{ once: true }} transition={{ duration: 1 }} /></div></div>
  );
}
export function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { if (words.length < 2) return; const t = setInterval(() => setI((x) => (x + 1) % words.length), 2200); return () => clearInterval(t); }, [words]);
  return <AnimatePresence mode="wait"><motion.span key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="inline-block text-primary">{words[i]}</motion.span></AnimatePresence>;
}
export function BackToTop() {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(scrollY > 500); addEventListener("scroll", f); return () => removeEventListener("scroll", f); }, []);
  if (!s) return null;
  return <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-5 right-5 z-40 rounded-full bg-primary text-white p-3 shadow-lg"><ArrowUp size={18} /></button>;
}
