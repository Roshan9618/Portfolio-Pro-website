import "./globals.css";
import { Inter, Poppins, Space_Grotesk } from "next/font/google";
import { getSettings } from "@/lib/mongodb";
import MetaPixel from "@/components/MetaPixel";
import Tracker from "@/components/Tracker";
import ConsentBanner from "@/components/ConsentBanner";
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--f-poppins" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--f-space" });
const FONT: Record<string, string> = { Inter: "var(--f-inter)", Poppins: "var(--f-poppins)", "Space Grotesk": "var(--f-space)" };
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const s = await getSettings();
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    title: s.seoTitle || s.siteName, description: s.seoDesc || s.tagline,
    icons: s.favicon ? { icon: s.favicon } : undefined,
    openGraph: { title: s.seoTitle || s.siteName, description: s.seoDesc || s.tagline, images: s.ogImage ? [s.ogImage] : [] },
    alternates: { canonical: s.canonical || base || undefined },
    metadataBase: base ? new URL(base) : undefined,
  };
}
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} ${space.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}` }} /></head>
      <body style={{ ["--primary" as string]: s.primary, ["--secondary" as string]: s.secondary, fontFamily: FONT[s.font] || FONT.Inter }}>
        {s.metaPixelEnabled && s.metaPixelId && <MetaPixel pixelId={s.metaPixelId} />}
        <Tracker /><ConsentBanner />
        {children}
      </body>
    </html>
  );
}
