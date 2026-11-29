"use client";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
export default function ProjectGrid({ projects }: { projects: any[] }) {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];
  const [c, setC] = useState("All");
  const list = projects.filter((p) => c === "All" || p.category === c);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">{cats.map((x) => <button key={x} onClick={() => setC(x)} className={`rounded-full px-4 py-1.5 text-sm border ${c === x ? "bg-primary text-white border-primary" : "border-slate-300 dark:border-slate-700"}`}>{x}</button>)}</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((p) => (
          <article key={p._id} className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:-translate-y-1 hover:shadow-xl transition">
            <Link href={`/projects/${p.slug}`}><img loading="lazy" src={p.image} alt={p.title} className="aspect-[16/10] w-full object-cover" /></Link>
            <div className="p-5">
              <p className="text-xs text-primary mb-1">{p.category}</p>
              <h3 className="font-semibold text-lg"><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">{(p.tech || []).map((t: string) => <span key={t} className="text-xs rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5">{t}</span>)}</div>
              <div className="flex gap-4 mt-4 text-sm">
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener" data-track="external_click" data-label={`Live: ${p.title}`} className="flex items-center gap-1 text-primary"><ExternalLink size={14} />Live</a>}
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener" data-track="external_click" data-label={`GitHub: ${p.title}`} className="flex items-center gap-1"><Github size={14} />Code</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
