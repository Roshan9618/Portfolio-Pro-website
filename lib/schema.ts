export type F = { n: string; l: string; t?: "text"|"area"|"num"|"img"|"bool"|"tags"|"date"|"sel"|"color"; o?: string[]; d?: any; g?: string };
const ord: F = { n: "order", l: "Order (small = first)", t: "num" };
export const SCHEMA: Record<string, { title: string; fields: F[]; hidden?: boolean }> = {
  skills: { title: "Skills", fields: [{ n: "name", l: "Skill name" }, { n: "category", l: "Category (Technical / Professional / Tools)" }, { n: "level", l: "Level 0-100", t: "num" }, ord] },
  services: { title: "Services", fields: [{ n: "title", l: "Title" }, { n: "description", l: "Description", t: "area" }, { n: "price", l: "Price (optional)" }, { n: "features", l: "Features (comma separated)", t: "tags" }, ord] },
  projects: { title: "Projects", fields: [{ n: "title", l: "Title" }, { n: "slug", l: "Slug (auto if empty)" }, { n: "category", l: "Category" }, { n: "image", l: "Image", t: "img" }, { n: "description", l: "Description", t: "area" }, { n: "tech", l: "Technologies (comma separated)", t: "tags" }, { n: "liveUrl", l: "Live preview URL" }, { n: "githubUrl", l: "GitHub URL" }, { n: "seoTitle", l: "SEO title" }, { n: "seoDesc", l: "SEO description" }, ord] },
  experience: { title: "Work Experience", fields: [{ n: "company", l: "Company" }, { n: "role", l: "Job title" }, { n: "period", l: "Duration (e.g. 2022 - Present)" }, { n: "description", l: "Description", t: "area" }, ord] },
  education: { title: "Education", fields: [{ n: "school", l: "School / University" }, { n: "degree", l: "Degree" }, { n: "period", l: "Duration" }, { n: "description", l: "Description", t: "area" }, ord] },
  certificates: { title: "Certificates", fields: [{ n: "name", l: "Certificate name" }, { n: "issuer", l: "Issuing organization" }, { n: "date", l: "Completion date" }, { n: "image", l: "Certificate image", t: "img" }, ord] },
  testimonials: { title: "Testimonials", fields: [{ n: "name", l: "Client name" }, { n: "role", l: "Role / Company" }, { n: "avatar", l: "Photo", t: "img" }, { n: "rating", l: "Rating 1-5", t: "num" }, { n: "text", l: "Review", t: "area" }, ord] },
  achievements: { title: "Achievements", fields: [{ n: "label", l: "Label (e.g. Happy Clients)" }, { n: "value", l: "Number", t: "num" }, { n: "suffix", l: "Suffix (+, %, k)" }, ord] },
  posts: { title: "Blog Posts", fields: [{ n: "title", l: "Title" }, { n: "slug", l: "Slug (auto if empty)" }, { n: "excerpt", l: "Short excerpt", t: "area" }, { n: "image", l: "Featured image", t: "img" }, { n: "category", l: "Category" }, { n: "tags", l: "Tags (comma separated)", t: "tags" }, { n: "content", l: "Content (blank line = new paragraph)", t: "area" }, { n: "seoTitle", l: "SEO title" }, { n: "seoDesc", l: "SEO description" }, { n: "published", l: "Published", t: "bool" }, { n: "publishAt", l: "Schedule publish at (optional)", t: "date" }] },
  categories: { title: "Blog Categories", fields: [{ n: "name", l: "Category name" }] },
  social: { title: "Social Links", fields: [{ n: "platform", l: "Platform (github, linkedin, twitter, instagram, youtube)" }, { n: "url", l: "URL" }, ord] },
  messages: { title: "Messages", hidden: true, fields: [{ n: "read", l: "Read", t: "bool" }, { n: "important", l: "Important", t: "bool" }] },
};
const sec = ["about", "skills", "services", "projects", "experience", "education", "testimonials", "achievements", "blog", "contact"];
export const SETTINGS: F[] = [
  { g: "Meta Pixel (Ads)", n: "metaPixelId", l: "Meta Pixel ID (Events Manager se copy karo)" },
  { g: "Meta Pixel (Ads)", n: "metaPixelEnabled", l: "Enable Meta Pixel", t: "bool" },
  { g: "General", n: "siteName", l: "Website name", d: "Aarav Sharma" },
  { g: "General", n: "tagline", l: "Tagline", d: "Full-stack developer & designer" },
  { g: "General", n: "logo", l: "Logo", t: "img" }, { g: "General", n: "favicon", l: "Favicon", t: "img" },
  { g: "Home & Contact", n: "name", l: "Your name", d: "Aarav Sharma" },
  { g: "Home & Contact", n: "title", l: "Designation", d: "Full-Stack Developer" },
  { g: "Home & Contact", n: "roles", l: "Animated roles (comma separated)", d: "Web Developer, UI Designer, Freelancer" },
  { g: "Home & Contact", n: "intro", l: "Intro text", t: "area", d: "I build fast, beautiful products for startups and businesses." },
  { g: "Home & Contact", n: "avatar", l: "Profile image", t: "img", d: "https://i.pravatar.cc/500?img=12" },
  { g: "Home & Contact", n: "heroBg", l: "Hero background image (optional)", t: "img" },
  { g: "Home & Contact", n: "cvUrl", l: "CV / Resume URL", d: "/sample-cv.txt" },
  { g: "Home & Contact", n: "email", l: "Email", d: "hello@example.com" },
  { g: "Home & Contact", n: "phone", l: "Phone", d: "+91 98765 43210" },
  { g: "Home & Contact", n: "whatsapp", l: "WhatsApp number (with country code)", d: "919876543210" },
  { g: "Home & Contact", n: "location", l: "Location", d: "Delhi NCR, India" },
  { g: "Home & Contact", n: "about", l: "About me", t: "area", d: "Main 4+ saal se web products bana raha hu. Clean code, strong design aur measurable results par focus karta hu.\n\nSaath hi startups ko MVP se scale tak le jaane me help karta hu." },
  { g: "Home & Contact", n: "navLinks", l: "Nav links (one per line: Label|/#id). Empty = automatic", t: "area" },
  { g: "Home & Contact", n: "footer", l: "Footer text", d: "Built with Next.js & MongoDB" },
  { g: "Appearance", n: "primary", l: "Primary color", t: "color", d: "#3b5bfd" },
  { g: "Appearance", n: "secondary", l: "Secondary color", t: "color", d: "#14b8a6" },
  { g: "Appearance", n: "font", l: "Font", t: "sel", o: ["Inter", "Poppins", "Space Grotesk"], d: "Inter" },
  ...sec.map((s) => ({ g: "Show / hide sections", n: "show_" + s, l: "Show " + s, t: "bool" as const, d: true })),
  { g: "SEO", n: "seoTitle", l: "Page title" }, { g: "SEO", n: "seoDesc", l: "Meta description", t: "area" },
  { g: "SEO", n: "ogImage", l: "Open Graph image", t: "img" }, { g: "SEO", n: "canonical", l: "Canonical URL (https://yoursite.com)" },
];
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export function clean(fields: F[], b: any) {
  const o: any = {};
  for (const f of fields) {
    if (!(f.n in b)) continue; const v = b[f.n];
    o[f.n] = f.t === "num" ? Number(v) || 0 : f.t === "bool" ? !!v
      : f.t === "tags" ? (Array.isArray(v) ? v : String(v).split(",")).map((x: string) => x.trim()).filter(Boolean)
      : String(v ?? "").slice(0, 20000);
  }
  return o;
}
