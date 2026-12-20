"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BarChart3, CreditCard, LayoutDashboard, LineChart, ListChecks, LogOut, Menu, Settings, Wallet, X } from "lucide-react";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase/client";
import { useApp } from "./AppProvider";

const ITEMS = [
  ["/app", "Dashboard", LayoutDashboard], ["/app/budgets", "Budgets", Wallet], ["/app/actuals", "Actuals", ListChecks],
  ["/app/variance", "Variance & AI", BarChart3], ["/app/forecast", "Forecast", LineChart], ["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings],
] as const;

export default function Sidebar() {
  const path = usePathname(); const router = useRouter(); const { email, plan, aiUsed } = useApp();
  const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false);
  async function signOut() { setBusy(true); await createClient().auth.signOut(); router.replace("/signin"); router.refresh(); }
  const body = (
    <>
      <div style={{ padding: "20px 20px 12px" }}><Logo /></div>
      <nav style={{ padding: 12, display: "grid", gap: 2 }}>
        {ITEMS.map(([href, label, Icon]) => {
          const active = href === "/app" ? path === "/app" : path.startsWith(href);
          return (<Link key={href} href={href} onClick={() => setOpen(false)} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", borderRadius: 10, fontWeight: 600, fontSize: 14.5, background: active ? "#d9fce7" : "transparent", color: active ? "#0a4d33" : "#1b2a47" }}><Icon size={18} />{label}</Link>);
        })}
      </nav>
      <div style={{ marginTop: "auto", padding: 16, borderTop: "1px solid var(--line)" }}>
        <p style={{ margin: "0 0 2px", fontSize: 12, color: "var(--muted)" }} className="th">{plan.name} plan</p>
        <p style={{ margin: "0 0 10px", fontSize: 12.5, color: "var(--muted)" }}>AI insights: {aiUsed} / {plan.aiPerMonth}</p>
        <p style={{ margin: "0 0 10px", fontSize: 13, overflow: "hidden", textOverflow: "ellipsis" }} title={email}>{email}</p>
        <button onClick={signOut} disabled={busy} className="btn btn-outline-d" style={{ width: "100%" }}><LogOut size={16} />{busy ? "Signing out..." : "Sign out"}</button>
      </div>
    </>
  );
  return (
    <>
      <aside className="app-side" style={{ width: 250, borderRight: "1px solid var(--line)", background: "#fff", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" }}>{body}</aside>
      <div className="app-top" style={{ display: "none", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid var(--line)", background: "#fff", position: "sticky", top: 0, zIndex: 40 }}>
        <Logo /><button aria-label="Menu" onClick={() => setOpen(!open)} className="burger" style={{ display: "block" }}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="app-drawer" style={{ position: "fixed", inset: "56px 0 0 0", background: "#fff", zIndex: 39, display: "flex", flexDirection: "column", overflow: "auto" }}>{body}</div>}
      <style>{`@media(max-width:860px){.app-side{display:none!important}.app-top{display:flex!important}.app-shell{flex-direction:column}}`}</style>
    </>
  );
}
