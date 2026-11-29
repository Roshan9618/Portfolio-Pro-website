import { notFound } from "next/navigation";
import { ExternalLink, Github } from "lucide-react";
import { one } from "@/lib/data";
import TrackOnView from "@/components/TrackOnView";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const p = await one("projects", { slug: params.slug });
  return p ? { title: p.seoTitle || p.title, description: p.seoDesc || p.description, openGraph: { images: [p.image] } } : {};
}
export default async function Project({ params }: { params: { slug: string } }) {
  const p = await one("projects", { slug: params.slug }); if (!p) notFound();
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <TrackOnView type="project_view" meta={{ slug: p.slug, title: p.title }} />
      <p className="text-primary text-sm">{p.category}</p><h1 className="text-4xl font-bold mt-1">{p.title}</h1>
      <img src={p.image} alt={p.title} className="rounded-2xl mt-8 w-full" />
      <p className="mt-8 text-slate-600 dark:text-slate-300 whitespace-pre-line">{p.description}</p>
      <div className="flex flex-wrap gap-2 mt-6">{(p.tech || []).map((t: string) => <span key={t} className="text-xs rounded bg-slate-100 dark:bg-slate-800 px-2 py-1">{t}</span>)}</div>
      <div className="flex gap-4 mt-8">
        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener" data-track="external_click" data-label={`Live: ${p.title}`} className="flex gap-2 items-center rounded-lg bg-primary text-white px-4 py-2"><ExternalLink size={16} />Live preview</a>}
        {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener" data-track="external_click" data-label={`GitHub: ${p.title}`} className="flex gap-2 items-center rounded-lg border px-4 py-2"><Github size={16} />GitHub</a>}
      </div>
    </main>
  );
}
