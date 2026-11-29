import Link from "next/link";
import { Download, Mail, MessageCircle, MapPin, Phone, Star } from "lucide-react";
import { getSettings } from "@/lib/mongodb";
import { all, live } from "@/lib/data";
import { Counter, SkillBar, Rotator } from "@/components/Bits";
import ProjectGrid from "@/components/ProjectGrid";
import ContactForm from "@/components/ContactForm";
import Social from "@/components/Social";
export const dynamic = "force-dynamic";
const Sec = ({ id, title, children, alt }: any) => (
  <section id={id} className={`py-20 scroll-mt-16 ${alt ? "bg-slate-50 dark:bg-slate-900/40" : ""}`}><div className="mx-auto max-w-6xl px-5"><h2 className="text-3xl font-bold mb-10">{title}</h2>{children}</div></section>
);
const Item = ({ a, b, c, d }: any) => (<div className="relative pl-6 border-l-2 border-primary/40 pb-6"><span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-primary" /><p className="text-xs text-slate-500">{c}</p><h3 className="font-semibold">{a}</h3><p className="text-sm text-primary">{b}</p>{d && <p className="text-sm text-slate-500 mt-1">{d}</p>}</div>);
export default async function Home() {
  const s = await getSettings(); const on = (k: string) => s["show_" + k] !== false;
  const [skills, services, projects, exp, edu, certs, tests, ach, posts, social] = await Promise.all([
    all("skills"), all("services"), all("projects"), all("experience"), all("education"), all("certificates"), all("testimonials"), all("achievements"),
    all("posts", live(), { createdAt: -1 }, 3), all("social"),
  ]);
  const cats = Array.from(new Set(skills.map((x) => x.category || "Other")));
  const wa = `https://wa.me/${String(s.whatsapp).replace(/\D/g, "")}`;
  const btn = "inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium";
  return (
    <main>
      <section className="relative overflow-hidden" style={s.heroBg ? { backgroundImage: `url(${s.heroBg})`, backgroundSize: "cover" } : undefined}>
        {!s.heroBg && <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_20%,var(--primary)/0.25,transparent),radial-gradient(50%_50%_at_10%_80%,var(--secondary)/0.2,transparent)] opacity-60" />}
        <div className="mx-auto max-w-6xl px-5 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-slate-500 mb-2">Hi, main hu</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">{s.name}</h1>
            <p className="text-2xl mt-3">{s.title} · <Rotator words={String(s.roles).split(",").map((x) => x.trim()).filter(Boolean)} /></p>
            <p className="mt-5 text-slate-600 dark:text-slate-300 max-w-lg">{s.intro}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#contact" data-track="cta_click" data-label="Hire Me" className={`${btn} bg-primary text-white`}>Hire Me</a>
              <a href={s.cvUrl} download data-track="resume_download" data-label="Download CV" className={`${btn} border border-slate-300 dark:border-slate-700`}><Download size={16} />Download CV</a>
              <a href={wa} target="_blank" rel="noopener" data-track="whatsapp_click" data-label="WhatsApp" className={`${btn} bg-green-600 text-white`}><MessageCircle size={16} />WhatsApp</a>
            </div>
            <div className="mt-6"><Social items={social} /></div>
          </div>
          <div className="mx-auto rounded-3xl p-3 bg-white/40 dark:bg-white/5 backdrop-blur border border-white/30 dark:border-white/10 shadow-2xl">
            <img src={s.avatar} alt={s.name} className="rounded-2xl w-72 h-80 object-cover" />
          </div>
        </div>
      </section>
      {on("about") && <Sec id="about" title="About me"><div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-4 text-slate-600 dark:text-slate-300">{String(s.about).split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}
          <div className="flex flex-wrap gap-6 text-sm pt-2"><span className="flex gap-2"><MapPin size={16} />{s.location}</span><span className="flex gap-2"><Mail size={16} />{s.email}</span><span className="flex gap-2"><Phone size={16} />{s.phone}</span></div></div>
        <div>{edu.slice(0, 3).map((e) => <Item key={e._id} a={e.degree} b={e.school} c={e.period} />)}</div></div></Sec>}
      {on("skills") && <Sec id="skills" title="Skills & expertise" alt><div className="grid md:grid-cols-3 gap-10">{cats.map((c) => <div key={c}><h3 className="font-semibold mb-4">{c}</h3><div className="space-y-4">{skills.filter((x) => (x.category || "Other") === c).map((x) => <SkillBar key={x._id} name={x.name} level={x.level} />)}</div></div>)}</div></Sec>}
      {on("services") && <Sec id="services" title="Services"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{services.map((x) => (
        <div key={x._id} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col"><h3 className="font-semibold text-lg">{x.title}</h3><p className="text-sm text-slate-500 mt-2">{x.description}</p>
          <ul className="text-sm mt-3 space-y-1 list-disc pl-4">{(x.features || []).map((f: string) => <li key={f}>{f}</li>)}</ul>
          {x.price && <p className="mt-4 font-semibold text-primary">{x.price}</p>}
          <a href="#contact" data-track="cta_click" data-label={`Quote: ${x.title}`} className="mt-auto pt-4 text-sm font-medium text-primary">Get a quote</a></div>))}</div></Sec>}
      {on("projects") && <Sec id="projects" title="Projects" alt><ProjectGrid projects={projects} /></Sec>}
      {on("experience") && <Sec id="experience" title="Work experience"><div className="max-w-2xl">{exp.map((e) => <Item key={e._id} a={e.role} b={e.company} c={e.period} d={e.description} />)}</div></Sec>}
      {on("education") && <Sec id="education" title="Education & certificates" alt><div className="grid md:grid-cols-2 gap-10"><div>{edu.map((e) => <Item key={e._id} a={e.degree} b={e.school} c={e.period} d={e.description} />)}</div>
        <div className="grid grid-cols-2 gap-4">{certs.map((c) => <div key={c._id} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">{c.image && <img loading="lazy" src={c.image} alt={c.name} className="aspect-video object-cover w-full" />}<div className="p-3"><p className="text-sm font-medium">{c.name}</p><p className="text-xs text-slate-500">{c.issuer} · {c.date}</p></div></div>)}</div></div></Sec>}
      {on("testimonials") && <Sec id="testimonials" title="What clients say"><div className="flex gap-6 overflow-x-auto snap-x pb-4">{tests.map((t) => (
        <figure key={t._id} className="snap-start shrink-0 w-80 rounded-2xl border border-slate-200 dark:border-slate-800 p-6"><div className="flex gap-0.5 text-amber-400">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
          <blockquote className="text-sm mt-3">{t.text}</blockquote><figcaption className="flex items-center gap-3 mt-4">{t.avatar && <img loading="lazy" src={t.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />}<span className="text-sm"><b>{t.name}</b><br /><span className="text-slate-500">{t.role}</span></span></figcaption></figure>))}</div></Sec>}
      {on("achievements") && <section id="achievements" className="py-16 bg-gradient-to-r from-primary to-secondary text-white"><div className="mx-auto max-w-6xl px-5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">{ach.map((a) => <div key={a._id}><p className="text-4xl font-bold"><Counter to={a.value} suffix={a.suffix} /></p><p className="text-sm opacity-90">{a.label}</p></div>)}</div></section>}
      {on("blog") && <Sec id="blog" title="Latest articles"><div className="grid md:grid-cols-3 gap-6">{posts.map((p) => (
        <Link key={p._id} href={`/blog/${p.slug}`} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-lg transition"><img loading="lazy" src={p.image} alt="" className="aspect-video object-cover w-full" /><div className="p-5"><p className="text-xs text-primary">{p.category}</p><h3 className="font-semibold mt-1">{p.title}</h3><p className="text-sm text-slate-500 mt-1 line-clamp-2">{p.excerpt}</p></div></Link>))}</div>
        <Link href="/blog" className="inline-block mt-8 text-primary font-medium">Sab articles dekho</Link></Sec>}
      {on("contact") && <Sec id="contact" title="Let's work together" alt><div className="grid md:grid-cols-2 gap-12"><ContactForm />
        <div className="space-y-4"><a href={`mailto:${s.email}`} data-track="email_click" data-label="Email" className="flex gap-3 items-center"><Mail size={18} />{s.email}</a><a href={`tel:${s.phone}`} className="flex gap-3 items-center"><Phone size={18} />{s.phone}</a>
          <a href={wa} target="_blank" rel="noopener" data-track="whatsapp_click" data-label="WhatsApp" className="flex gap-3 items-center"><MessageCircle size={18} />WhatsApp par message karo</a><p className="flex gap-3 items-center"><MapPin size={18} />{s.location}</p><Social items={social} /></div></div></Sec>}
    </main>
  );
}
