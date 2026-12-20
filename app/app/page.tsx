"use client";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useApp } from "@/components/app/AppProvider";
import { useBudgetData } from "@/components/app/useBudgetData";
import { BudgetPicker, Err, Head, Kpi, Loading, NoBudget } from "@/components/app/ui";
import { byCategory, money, monthlySeries, totals } from "@/lib/finance";

export default function Dashboard() {
  const { selected, budgets, loading: l0, plan, aiUsed } = useApp();
  const { lines, txs, loading, error } = useBudgetData(selected?.id ?? null);
  if (l0) return <Loading />;
  if (!selected) return (<><Head title="Dashboard" sub="Welcome to BudgetBlocks." /><NoBudget /></>);
  const b = totals(lines), a = totals(txs), rows = byCategory(lines, txs);
  const series = monthlySeries(selected.fiscal_year, lines, txs);
  const spendVar = a.expense - b.expense;
  return (<>
    <Head title="Dashboard" sub={`${selected.name} · FY${selected.fiscal_year}`} action={<BudgetPicker />} />
    <Err msg={error} />
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
      <Kpi label="Budgeted revenue" value={money(b.revenue)} /><Kpi label="Actual revenue" value={money(a.revenue)} tone={a.revenue >= b.revenue ? "good" : "bad"} />
      <Kpi label="Budgeted expenses" value={money(b.expense)} /><Kpi label="Actual expenses" value={money(a.expense)} tone={spendVar <= 0 ? "good" : "bad"} />
      <Kpi label="Actual net" value={money(a.net)} tone={a.net >= 0 ? "good" : "bad"} />
    </div>
    <div className="app-card" style={{ padding: 24, marginTop: 20 }}>
      <h2 style={{ margin: "0 0 16px", fontSize: 18, color: "var(--dark-blue)" }}>Net by month: budget vs actual</h2>
      {loading ? <Loading /> : (
        <div style={{ height: 300 }}><ResponsiveContainer><BarChart data={series}><CartesianGrid strokeDasharray="3 3" stroke="#e4e9f2" /><XAxis dataKey="month" /><YAxis tickFormatter={(v) => `$${v / 1000}k`} /><Tooltip formatter={(v) => money(Number(v))} /><Legend />
          <Bar dataKey="budgetNet" name="Budget net" fill="#12264d" radius={[4, 4, 0, 0]} /><Bar dataKey="actualNet" name="Actual net" fill="#229e66" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>)}
    </div>
    <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", marginTop: 20 }}>
      <div className="app-card" style={{ padding: 24 }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18, color: "var(--dark-blue)" }}>Largest variances</h2>
        {rows.length === 0 ? <p style={{ color: "var(--muted)" }}>Add budget lines and actuals to see variances.</p> : rows.slice(0, 5).map((r) => (
          <div key={r.type + r.category} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderTop: "1px solid var(--line)" }}>
            <span>{r.category} <small style={{ color: "var(--muted)" }}>({r.type})</small></span><b style={{ color: r.favorable ? "#0a7a4b" : "#c0392b" }}>{r.variance >= 0 ? "+" : ""}{money(r.variance)}</b></div>))}
        <Link href="/app/variance" style={{ color: "var(--green)", fontWeight: 700, fontSize: 14 }}>Open variance analysis →</Link>
      </div>
      <div className="app-card" style={{ padding: 24 }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18, color: "var(--dark-blue)" }}>Your plan</h2>
        <p style={{ margin: "0 0 6px" }}><b>{plan.name}</b> · {budgets.length} of {plan.budgets} budgets · {aiUsed} of {plan.aiPerMonth} AI insights this month</p>
        <Link href="/app/billing" style={{ color: "var(--green)", fontWeight: 700, fontSize: 14 }}>Manage billing →</Link>
      </div>
    </div>
  </>);
}
