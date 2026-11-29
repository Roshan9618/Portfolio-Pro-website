import bcrypt from "bcryptjs";
import { getDb } from "../lib/mongodb";
const img = (s: string, w = 800, h = 500) => `https://picsum.photos/seed/${s}/${w}/${h}`;
const body = "Yeh ek demo article hai. Admin panel se isko edit ya delete kar sakte ho.\n\nHar paragraph ke beech blank line chhodo. Yaha apna real content likho aur SEO title/description bhi set karo.\n\nPublish toggle ya schedule date se control karo ki article kab live ho.";
const demo: Record<string, any[]> = {
  skills: [["React", "Technical", 92], ["Next.js", "Technical", 90], ["TypeScript", "Technical", 88], ["Node.js", "Technical", 85], ["MongoDB", "Technical", 82], ["Communication", "Professional", 90], ["Problem solving", "Professional", 93], ["Team leadership", "Professional", 80], ["Figma", "Tools", 85], ["Git & GitHub", "Tools", 90], ["Vercel", "Tools", 88], ["Tailwind CSS", "Tools", 94]].map(([name, category, level], order) => ({ name, category, level, order })),
  services: [
    { title: "Web Development", description: "Fast, SEO-friendly websites aur web apps.", price: "From ₹25,000", features: ["Next.js", "Responsive", "CMS"], order: 0 },
    { title: "UI/UX Design", description: "Clean interfaces jo convert karte hain.", price: "From ₹15,000", features: ["Figma", "Design system", "Prototype"], order: 1 },
    { title: "SaaS MVP", description: "Idea se launch tak, end-to-end.", price: "Custom quote", features: ["Auth", "Payments", "Dashboard"], order: 2 },
    { title: "Digital Marketing Setup", description: "Analytics, pixel aur landing pages.", price: "From ₹10,000", features: ["Meta Pixel", "SEO", "Landing page"], order: 3 }],
  projects: [["FoodDash", "Web App", "Online food ordering dashboard with live orders."], ["ShopEase", "E-commerce", "Fast Shopify-style store with custom checkout."], ["FitTrack", "Mobile", "Workout tracker with progress charts."], ["BrandKit", "Design", "Brand identity and design system for a startup."], ["TaskFlow", "Web App", "Kanban-based SaaS for small teams."], ["TravelNest", "Design", "Travel booking app UI/UX concept."]].map(([title, category, description], i) => ({ title, slug: String(title).toLowerCase(), category, description, image: img("proj" + i), tech: ["Next.js", "TypeScript", "MongoDB"], liveUrl: "https://example.com", githubUrl: "https://github.com", order: i })),
  experience: [{ company: "Pixel Studio", role: "Senior Full-Stack Developer", period: "2024 - Present", description: "Led web products for 10+ clients, improved performance by 40%.", order: 0 }, { company: "StartupHub", role: "Frontend Developer", period: "2022 - 2024", description: "Built dashboards and design systems in React.", order: 1 }, { company: "Freelance", role: "Web Developer", period: "2020 - 2022", description: "Delivered 30+ websites for small businesses.", order: 2 }],
  education: [{ school: "Delhi University", degree: "BCA", period: "2022 - 2025", description: "Focus on software development and AI.", order: 0 }, { school: "Govt. Senior Secondary School", degree: "Class 12 (Science)", period: "2020 - 2022", description: "", order: 1 }],
  certificates: [["Meta Front-End Developer", "Coursera", "Mar 2024"], ["AWS Cloud Practitioner", "Amazon", "Aug 2024"], ["Google UX Design", "Google", "Jan 2025"]].map(([name, issuer, date], i) => ({ name, issuer, date, image: img("cert" + i, 600, 400), order: i })),
  testimonials: [["Rohit Verma", "CEO, BuildFast", "Bahut professional kaam. Time par delivery aur design top-class."], ["Neha Gupta", "Founder, Glow Co.", "Hamari sales website ke baad 2x badh gayi. Highly recommended!"], ["David Lee", "PM, CloudNine", "Great communication and clean code. Will hire again."]].map(([name, role, text], i) => ({ name, role, text, rating: 5, avatar: `https://i.pravatar.cc/100?img=${i + 20}`, order: i })),
  achievements: [{ label: "Projects completed", value: 60, suffix: "+", order: 0 }, { label: "Happy clients", value: 40, suffix: "+", order: 1 }, { label: "Years of experience", value: 5, suffix: "+", order: 2 }, { label: "Awards", value: 7, suffix: "", order: 3 }],
  categories: [{ name: "Web Development" }, { name: "Design" }, { name: "Career" }],
  posts: [["How to launch your first SaaS", "Web Development"], ["5 UI mistakes that kill conversions", "Design"], ["Freelancing se full-time founder tak", "Career"], ["Next.js SEO checklist", "Web Development"]].map(([title, category], i) => ({ title, slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), excerpt: "Short summary of the article goes here.", image: img("post" + i), category, tags: ["tips", "growth"], content: body, published: true, publishAt: "", seoTitle: "", seoDesc: "" })),
  social: [{ platform: "github", url: "https://github.com", order: 0 }, { platform: "linkedin", url: "https://linkedin.com", order: 1 }, { platform: "twitter", url: "https://x.com", order: 2 }, { platform: "instagram", url: "https://instagram.com", order: 3 }],
  messages: [{ name: "Demo Client", email: "client@example.com", phone: "", message: "Hi, mujhe ek business website banwani hai. Quote bhejiye.", read: false, important: false }],
};
(async () => {
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase(), pw = process.env.ADMIN_PASSWORD || "";
  if (!email || pw.length < 8) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ chars) in .env.local");
  const db = await getDb();
  await db.collection("admin_users").updateOne({ email }, { $set: { email, passwordHash: await bcrypt.hash(pw, 12) } }, { upsert: true });
  await db.collection("admin_users").createIndex({ email: 1 }, { unique: true });
  await db.collection("analytics_events").createIndex({ createdAt: -1 });
  await db.collection("analytics_events").createIndex({ type: 1, createdAt: -1 });
  await db.collection("posts").createIndex({ slug: 1 }); await db.collection("projects").createIndex({ slug: 1 });
  for (const [col, docs] of Object.entries(demo)) {
    const c = db.collection(col);
    if ((await c.countDocuments()) === 0) { await c.insertMany(docs.map((d) => ({ ...d, createdAt: new Date() }))); console.log("Demo data:", col); }
  }
  console.log("Admin ready:", email); process.exit(0);
})();
