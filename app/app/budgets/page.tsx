"use client";
import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useApp } from "@/components/app/AppProvider";
import { Err, Head, Loading } from "@/components/app/ui";

export default function Budgets() {
  const { budgets, plan, loading, refresh, select, userId } = useApp();
  const [name, setName] = useState(""); const [year, setYear] = useState(new Date().getFullYear());
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const full = budgets.length >= plan.budgets;
  async function create(e: React.FormEvent) {
    e.preventDefault(); if (full) return; setBusy(true); setErr("");
    const { data, error } = await createClient().from("bbx_budgets").insert({ name: name.trim(), fiscal_year: year, user_id: userId }).select().single();
    setBusy(false); if (error) return setErr(error.message);
    setName(""); await refresh(); select(data.id);
  }
  async function remove(id: string) {
    if (!confirm("Delete this budget and all of its lines, actuals and scenarios?")) return;
    const { error } = await createClient().from("bbx_budgets").delete().eq("id", id); if (error) setErr(error.message); else refresh();
  }
  return (<>
    <Head title="Budgets" sub={`${budgets.length} of ${plan.budgets} budgets used on the ${plan.name} plan.`} />
    <form onSubmit={create} className="app-card" style={{ padding: 20, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <input className="field" style={{ flex: "1 1 220px", width: "auto" }} placeholder="Budget name, e.g. FY Operating Budget" value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} />
      <input className="field" style={{ width: 110 }} type="number" min={2000} max={2100} value={year} onChange={(e) => setYear(Number(e.target.value))} required />
      <button className="btn btn-primary" disabled={busy || full}>{busy ? "Creating..." : "Create budget"}</button>
    </form>
    {full && <p style={{ color: "#a15c00", margin: "12px 0" }}>You have reached your plan's budget limit. <Link href="/app/billing" style={{ color: "var(--green)", fontWeight: 700 }}>Upgrade</Link> to add more.</p>}
    <Err msg={err} />
    <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
      {loading ? <Loading /> : budgets.length === 0 ? <p style={{ color: "var(--muted)" }}>No budgets yet.</p> : budgets.map((b) => (
        <div key={b.id} className="app-card" style={{ padding: 18, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div><b style={{ color: "var(--dark-blue)" }}>{b.name}</b><div style={{ color: "var(--muted)", fontSize: 14 }}>Fiscal year {b.fiscal_year}</div></div>
          <div style={{ display: "flex", gap: 8 }}><Link href={`/app/budgets/${b.id}`} className="btn btn-outline-d">Edit lines</Link>
            <button aria-label="Delete budget" onClick={() => remove(b.id)} className="btn btn-ghost"><Trash2 size={18} /></button></div>
        </div>))}
    </div>
  </>);
}
