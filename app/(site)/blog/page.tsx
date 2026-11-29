import Link from "next/link";
import { all, live } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = { title: "Blog" };
export default async function Blog({ searchParams }: { searchParams: { q?: string; cat?: string } }) {
  const q = (searchParams.q || "").trim().slice(0, 60), cat = searchParams.cat || "";
  const esc = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const filter: any = { $and: [live(), ...(cat ? [{ category: cat }] : []), ...(q ? [{ $or: [{ title: { $regex: esc, $options: "i" } }, { content: { $regex: esc, $options: "i" } }] }] : [])] };
  const [posts, cats] = await Promise.all([all("posts", filter, { createdAt: -1 }), all("categories")]);
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="text-4xl font-bold mb-6">Blog</h1>
      <form className="flex gap-2 mb-6"><input name="q" defaultValue={q} placeholder="Search articles..." className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2" aria-label="Search" /><button className="rounded-lg bg-primary text-white px-4">Search</button></form>
      <div className="flex flex-wrap gap-2 mb-8"><Link href="/blog" className="rounded-full border px-3 py-1 text-sm">All</Link>{cats.map((c) => <Link key={c._id} href={`/blog?cat=${encodeURIComponent(c.name)}`} className={`rounded-full border px-3 py-1 text-sm ${cat === c.name ? "bg-primary text-white" : ""}`}>{c.name}</Link>)}</div>
      {!posts.length && <p className="text-slate-500">Koi article nahi mila.</p>}
      <div className="grid md:grid-cols-3 gap-6">{posts.map((p) => (
        <Link key={p._id} href={`/blog/${p.slug}`} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-lg transition"><img loading="lazy" src={p.image} alt="" className="aspect-video object-cover w-full" /><div className="p-5"><p className="text-xs text-primary">{p.category}</p><h2 className="font-semibold mt-1">{p.title}</h2><p className="text-sm text-slate-500 mt-1 line-clamp-2">{p.excerpt}</p></div></Link>))}</div>
    </main>
  );
}
