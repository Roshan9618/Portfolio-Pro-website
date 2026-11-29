import { all, live } from "@/lib/data";
export default async function sitemap() {
  const b = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [p, posts] = await Promise.all([all("projects"), all("posts", live())]);
  return [{ url: b }, { url: b + "/blog" }, ...p.map((x) => ({ url: `${b}/projects/${x.slug}` })), ...posts.map((x) => ({ url: `${b}/blog/${x.slug}` }))];
}
