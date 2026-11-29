import Link from "next/link";
import { notFound } from "next/navigation";
import { all, live, one } from "@/lib/data";
import TrackOnView from "@/components/TrackOnView";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const p = await one("posts", { slug: params.slug, ...live() });
  return p ? { title: p.seoTitle || p.title, description: p.seoDesc || p.excerpt, openGraph: { images: [p.image] } } : {};
}
export default async function Post({ params }: { params: { slug: string } }) {
  const p = await one("posts", { slug: params.slug, ...live() }); if (!p) notFound();
  const related = await all("posts", { $and: [live(), { category: p.category }, { slug: { $ne: p.slug } }] }, { createdAt: -1 }, 3);
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <TrackOnView type="blog_view" meta={{ slug: p.slug, title: p.title }} />
      <p className="text-primary text-sm">{p.category}</p><h1 className="text-4xl font-bold mt-1">{p.title}</h1>
      <img src={p.image} alt="" className="rounded-2xl mt-8 w-full" />
      <div className="mt-8 space-y-5 text-slate-700 dark:text-slate-300 leading-relaxed">{String(p.content).split(/\n\n+/).map((t, i) => <p key={i}>{t}</p>)}</div>
      <div className="flex gap-2 mt-8">{(p.tags || []).map((t: string) => <span key={t} className="text-xs rounded bg-slate-100 dark:bg-slate-800 px-2 py-1">#{t}</span>)}</div>
      {related.length > 0 && <div className="mt-14"><h2 className="font-semibold text-xl mb-4">Related articles</h2><div className="space-y-2">{related.map((r) => <Link key={r._id} href={`/blog/${r.slug}`} className="block text-primary">{r.title}</Link>)}</div></div>}
    </main>
  );
}
