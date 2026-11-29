"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
export default function Nav({ name, logo, links }: { name: string; logo?: string; links: { l: string; h: string }[] }) {
  const [o, setO] = useState(false);
  const toggle = () => { const d = document.documentElement.classList.toggle("dark"); localStorage.setItem("theme", d ? "dark" : "light"); };
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/60 dark:border-slate-800/60">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-5 h-16">
        <Link href="/" className="font-bold flex items-center gap-2">{logo && <img src={logo} alt="" className="h-8" />}{name}</Link>
        <nav className="hidden md:flex gap-6 text-sm">{links.map((x) => <a key={x.h} href={x.h} className="hover:text-primary">{x.l}</a>)}</nav>
        <div className="flex items-center">
          <button aria-label="Toggle theme" onClick={toggle} className="p-2"><Sun size={18} className="hidden dark:block" /><Moon size={18} className="dark:hidden" /></button>
          <button className="md:hidden p-2" aria-label="Menu" onClick={() => setO(!o)}>{o ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {o && <div className="md:hidden px-5 pb-4 flex flex-col gap-3">{links.map((x) => <a key={x.h} href={x.h} onClick={() => setO(false)}>{x.l}</a>)}</div>}
    </header>
  );
}
