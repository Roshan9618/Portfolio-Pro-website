import Nav from "@/components/Nav";
import { BackToTop } from "@/components/Bits";
import { getSettings } from "@/lib/mongodb";
const AUTO = [["about", "About"], ["skills", "Skills"], ["services", "Services"], ["projects", "Projects"], ["experience", "Experience"], ["blog", "Blog"], ["contact", "Contact"]];
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const custom = String(s.navLinks || "").split("\n").map((x) => x.split("|")).filter((x) => x[1]).map((x) => ({ l: x[0].trim(), h: x[1].trim() }));
  const links = custom.length ? custom : AUTO.filter(([k]) => s["show_" + k] !== false).map(([k, l]) => ({ l, h: "/#" + k }));
  return (
    <>
      <Nav name={s.siteName} logo={s.logo} links={links} />
      {children}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} {s.siteName}. {s.footer}</footer>
      <BackToTop />
    </>
  );
}
