"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
declare global { interface Window { fbq?: (...a: unknown[]) => void } }
export default function MetaPixel({ pixelId }: { pixelId: string }) {
  const p = usePathname(); const [ok, setOk] = useState(false);
  useEffect(() => { const f = () => setOk(localStorage.getItem("consent") === "yes"); f(); window.addEventListener("consent-change", f); return () => window.removeEventListener("consent-change", f); }, []);
  useEffect(() => { if (ok) window.fbq?.("track", "PageView"); }, [p, ok]);
  if (!ok || p.startsWith("/admin") || !/^\d{10,20}$/.test(pixelId)) return null;
  return <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}</Script>;
}
