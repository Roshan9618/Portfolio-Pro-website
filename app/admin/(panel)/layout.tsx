import Link from "next/link";
import { SCHEMA } from "@/lib/schema";
import LogoutButton from "./LogoutButton";
export default function Panel({ children }: { children: React.ReactNode }) {
  const L = "block rounded px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-900";
  return (
    <div className="min-h-screen md:flex">
      <aside className="md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-4 md:min-h-screen">
        <p className="font-semibold mb-3">Admin panel</p>
        <nav className="flex md:flex-col flex-wrap gap-1">
          <Link href="/admin" className={L}>Overview</Link><Link href="/admin/analytics" className={L}>Analytics</Link><Link href="/admin/messages" className={L}>Messages</Link>
          {Object.entries(SCHEMA).filter(([, s]) => !s.hidden).map(([k, s]) => <Link key={k} href={`/admin/content/${k}`} className={L}>{s.title}</Link>)}
          <Link href="/admin/media" className={L}>Media library</Link><Link href="/admin/settings" className={L}>Settings</Link><Link href="/" target="_blank" className={L}>View site</Link>
        </nav>
        <div className="mt-4"><LogoutButton /></div>
      </aside>
      <section className="flex-1 p-6 min-w-0">{children}</section>
    </div>
  );
}
