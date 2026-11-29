import { Github, Linkedin, Twitter, Instagram, Youtube, Globe } from "lucide-react";
const M: Record<string, any> = { github: Github, linkedin: Linkedin, twitter: Twitter, x: Twitter, instagram: Instagram, youtube: Youtube };
export default function Social({ items }: { items: any[] }) {
  return <div className="flex gap-3">{items.map((s) => { const I = M[String(s.platform).toLowerCase()] || Globe; return <a key={s._id} href={s.url} target="_blank" rel="noopener" aria-label={s.platform} data-track="external_click" data-label={s.platform} className="p-2 rounded-full border border-slate-300 dark:border-slate-700 hover:text-primary"><I size={18} /></a>; })}</div>;
}
