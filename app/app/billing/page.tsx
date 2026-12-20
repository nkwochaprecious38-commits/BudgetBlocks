"use client";
import { Check } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Head, Loading } from "@/components/app/ui";
import PlanButton from "@/components/PlanButton";
import { PLANS } from "@/lib/plans";

export default function Billing() {
  const { plan, budgets, aiUsed, loading, refresh } = useApp();
  if (loading) return <Loading />;
  return (<>
    <Head title="Billing & subscription" sub="Upgrade at any time. Your plan updates once Stripe confirms the payment." />
    <div className="app-card" style={{ padding: 24, display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}>
      <div><p className="th" style={{ margin: "0 0 6px" }}>Current plan</p><p style={{ margin: 0, fontSize: 28, fontWeight: 600, color: "var(--dark-blue)" }}>{plan.name} {plan.price ? <small style={{ fontSize: 16, color: "var(--muted)" }}>${plan.price}/month</small> : null}</p></div>
      <div style={{ minWidth: 260 }}>
        {[["Budgets", budgets.length, plan.budgets], ["AI insights this month", aiUsed, plan.aiPerMonth]].map(([l, u, m]: any) => (
          <div key={l} style={{ marginBottom: 10 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>{l}</span><b>{u} / {m}</b></div>
            <div style={{ height: 8, background: "#e4e9f2", borderRadius: 99 }}><div style={{ height: 8, width: `${Math.min(100, (u / m) * 100)}%`, background: "#229e66", borderRadius: 99 }} /></div></div>))}
      </div>
      <button className="btn btn-outline-d" onClick={refresh}>Refresh status</button>
    </div>
    <p style={{ fontSize: 13, color: "var(--muted)", margin: "12px 0 20px" }}>After paying, it can take a few seconds for the payment confirmation to reach us. Use Refresh status if your plan has not changed yet.</p>
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
      {PLANS.filter((p) => p.id !== "free").map((p) => (
        <div key={p.id} className={`price-card ${p.id === plan.id ? "pop" : ""}`}>
          <h3 style={{ margin: 0, fontSize: 20, color: "var(--dark-blue)" }}>{p.name}</h3><div style={{ fontSize: 34, fontWeight: 500, margin: "6px 0" }}>${p.price}<small style={{ fontSize: 14, color: "var(--muted)" }}> / month</small></div>
          <ul>{p.features.map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
          <div style={{ marginTop: "auto" }}><PlanButton plan={p} current={p.id === plan.id} /></div></div>))}
    </div>
  </>);
}
