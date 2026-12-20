"use client";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useApp } from "@/components/app/AppProvider";
import { useBudgetData } from "@/components/app/useBudgetData";
import { BudgetPicker, Err, Head, Kpi, Loading, NoBudget } from "@/components/app/ui";
import { byCategory, money, totals } from "@/lib/finance";

interface Insight { headline: string; summary: string; drivers: { category: string; explanation: string }[]; risks: string[]; actions: string[] }

export default function Variance() {
  const { selected, loading: l0, plan, aiUsed, refresh } = useApp();
  const { lines, txs, loading, error } = useBudgetData(selected?.id ?? null);
  const [ai, setAi] = useState<Insight | null>(null); const [aiErr, setAiErr] = useState(""); const [busy, setBusy] = useState(false);
  if (l0) return <Loading />;
  if (!selected) return (<><Head title="Variance & AI" /><NoBudget /></>);
  const rows = byCategory(lines, txs); const b = totals(lines), a = totals(txs);
  const left = plan.aiPerMonth - aiUsed;

  async function run() {
    setBusy(true); setAiErr(""); setAi(null);
    const { data: { session } } = await createClient().auth.getSession();
    const res = await fetch("/api/ai/insight", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session?.access_token}` }, body: JSON.stringify({ budgetId: selected!.id }) });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setAiErr(j.error || `Request failed (${res.status})`);
    setAi(j.insight); refresh();
  }
  return (<>
    <Head title="Variance & AI" sub="Actual minus budget, by category. Favorable means revenue at or above plan, or spend at or below plan." action={<BudgetPicker />} />
    <Err msg={error} />
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
      <Kpi label="Revenue variance" value={money(a.revenue - b.revenue)} tone={a.revenue >= b.revenue ? "good" : "bad"} />
      <Kpi label="Expense variance" value={money(a.expense - b.expense)} tone={a.expense <= b.expense ? "good" : "bad"} />
      <Kpi label="Net variance" value={money(a.net - b.net)} tone={a.net >= b.net ? "good" : "bad"} />
    </div>
    <div className="app-card" style={{ marginTop: 20, overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
        <thead><tr className="th" style={{ textAlign: "left" }}><th style={{ padding: 14 }}>Category</th><th>Type</th><th style={{ textAlign: "right" }}>Budget</th><th style={{ textAlign: "right" }}>Actual</th><th style={{ textAlign: "right" }}>Variance</th><th style={{ textAlign: "right", paddingRight: 14 }}>%</th></tr></thead>
        <tbody>{loading ? <tr><td colSpan={6} style={{ padding: 20 }}><Loading /></td></tr> : rows.length === 0 ? <tr><td colSpan={6} style={{ padding: 20, color: "var(--muted)" }}>Add budget lines and actuals to see variance.</td></tr> : rows.map((r) => (
          <tr key={r.type + r.category} style={{ borderTop: "1px solid var(--line)" }}><td style={{ padding: 12 }}>{r.category}</td><td>{r.type}</td><td style={{ textAlign: "right" }}>{money(r.budget)}</td><td style={{ textAlign: "right" }}>{money(r.actual)}</td>
            <td style={{ textAlign: "right", fontWeight: 700, color: r.favorable ? "#0a7a4b" : "#c0392b" }}>{r.variance >= 0 ? "+" : ""}{money(r.variance)}</td><td style={{ textAlign: "right", paddingRight: 14 }}>{r.pct === null ? "n/a" : `${r.pct}%`}</td></tr>))}</tbody>
      </table>
    </div>
    <div className="app-card" style={{ marginTop: 20, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <div><h2 style={{ margin: 0, fontSize: 20, color: "var(--dark-blue)", display: "flex", gap: 8, alignItems: "center" }}><Sparkles size={20} color="#229e66" />AI variance commentary</h2>
          <p style={{ margin: "6px 0 0", color: "var(--muted)", fontSize: 14 }}>Numbers are computed by the platform. The model only writes the explanation. {left} of {plan.aiPerMonth} insights left this month.</p></div>
        <button className="btn btn-primary" onClick={run} disabled={busy || rows.length === 0 || left <= 0}>{busy ? "Analyzing..." : "Generate insight"}</button>
      </div>
      <Err msg={aiErr} />
      {ai && (<div style={{ marginTop: 20, lineHeight: 1.65 }}>
        <h3 style={{ fontSize: 18, color: "var(--dark-blue)", margin: "0 0 8px" }}>{ai.headline}</h3><p style={{ margin: "0 0 14px" }}>{ai.summary}</p>
        <b>Drivers</b><ul>{ai.drivers.map((d) => <li key={d.category}><b>{d.category}:</b> {d.explanation}</li>)}</ul>
        <b>Risks</b><ul>{ai.risks.map((r) => <li key={r}>{r}</li>)}</ul>
        <b>Suggested actions</b><ul>{ai.actions.map((r) => <li key={r}>{r}</li>)}</ul>
        <p style={{ fontSize: 12.5, color: "var(--muted)" }}>AI-generated draft. Review before sharing.</p></div>)}
    </div>
  </>);
}
