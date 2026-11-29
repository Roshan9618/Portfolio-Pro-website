"use client";
export default function LogoutButton() {
  return <button className="text-sm text-slate-500 hover:underline" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); location.href = "/admin/login"; }}>Log out</button>;
}
