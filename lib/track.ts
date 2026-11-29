"use client";
const recent: Record<string, number> = {};
export function track(type: string, meta: Record<string, string> = {}) {
  try {
    if (localStorage.getItem("consent") !== "yes") return;
    const key = type + location.pathname + (meta.label || meta.slug || "");
    const now = Date.now(); if (recent[key] && now - recent[key] < 1000) return; recent[key] = now;
    let vid = localStorage.getItem("vid"); if (!vid) { vid = crypto.randomUUID(); localStorage.setItem("vid", vid); }
    let sid = sessionStorage.getItem("sid"); if (!sid) { sid = crypto.randomUUID(); sessionStorage.setItem("sid", sid); }
    const body = JSON.stringify({ type, vid, sid, path: location.pathname, ref: document.referrer, meta });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) fetch("/api/track", { method: "POST", body, keepalive: true });
    const map: Record<string, string> = { whatsapp_click: "Contact", email_click: "Contact", resume_download: "Lead", contact_submit: "Lead", project_view: "ViewContent" };
    if (map[type]) window.fbq?.("track", map[type]);
  } catch {}
}
