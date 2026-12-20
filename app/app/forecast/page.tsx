"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Trash2 } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { useBudgetData } from "@/components/app/useBudgetData";
import { BudgetPicker, Err, Head, Kpi, Loading, NoBudget } from "@/components/app/ui";
import { forecast, money, totals } from "@/lib/finance";

interface Scn { id: string; name: string; revenue_growth: number; expense_change: number }

export default function Forecast() {
  const { selected, userId, loading: l0, plan } = useApp();
  const { lines, txs, loading, error, sb } = useBudgetData(selected?.id ?? null);
  const [scn, setScn] = useState<Scn[]>([]); const [g, setG] = useState(0); const [e, setE] = useState(0); const [name, setName] = useState(""); const [err, setErr] = useState("");
  const bid = selected?.id;
  const load = async () => { if (!bid) return setScn([]); const { data } = await sb.from("bbx_scenarios").select("id,name,revenue_growth,expense_change").eq("budget_id", bid).order("created_at"); setScn((data ?? []).map((x: any) => ({ ...x, revenue_growth: Number(x.revenue_growth), expense_change: Number(x.expense_change) }))); };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [bid]);
  if (l0) return <Loading />;
  if (!selected) return (<><Head title="Forecast" /><NoBudget /></>);
  const base = forecast(selected.fiscal_year, lines, txs, 0, 0);
  const cur = forecast(selected.fiscal_year, lines, txs, g, e);
  const chart = cur.map((c, i) => ({ month: c.month, Baseline: base[i].net, Scenario: c.net }));
  const sum = totals(cur.flatMap((x) => [{ type: "revenue" as const, amount: x.revenue }, { type: "expense" as const, amount: x.expense }]));
  const locked = plan.id === "free";

  async function save(ev: React.FormEvent) {
    ev.preventDefault(); setErr("");
    const { error } = await sb.from("bbx_scenarios").insert({ budget_id: bid, user_id: userId, name: name.trim(), revenue_growth: g, expense_change: e });
    if (error) return setErr(error.message); setName(""); load();
  }
  async function del(id: string) { await sb.from("bbx_scenarios").delete().eq("id", id); load(); }

  return (<>
    <Head title="Forecast & scenarios" sub="Actual months stay as recorded. Remaining months start from the average of the last three actual months, then your drivers apply." action={<BudgetPicker />} />
    <Err msg={error || err} />
    <div className="app-card" style={{ padding: 24 }}>
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
        <label><span className="th">Revenue growth per month: {g}%</span><input type="range" min={-10} max={20} step={0.5} value={g} onChange={(x) => setG(Number(x.target.value))} style={{ width: "100%" }} /></label>
        <label><span className="th">Expense change: {e}%</span><input type="range" min={-30} max={30} step={0.5} value={e} onChange={(x) => setE(Number(x.target.value))} style={{ width: "100%" }} /></label>
      </div>
      <div style={{ height: 300, marginTop: 20 }}>{loading ? <Loading /> : <ResponsiveContainer><LineChart data={chart}><CartesianGrid strokeDasharray="3 3" stroke="#e4e9f2" /><XAxis dataKey="month" /><YAxis tickFormatter={(v) => `$${v / 1000}k`} /><Tooltip formatter={(v) => money(Number(v))} /><Legend />
        <Line type="monotone" dataKey="Baseline" stroke="#12264d" strokeWidth={2} dot={false} /><Line type="monotone" dataKey="Scenario" stroke="#229e66" strokeWidth={3} dot={false} /></LineChart></ResponsiveContainer>}</div>
    </div>
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", marginTop: 16 }}>
      <Kpi label="Forecast revenue (year)" value={money(sum.revenue)} /><Kpi label="Forecast expenses (year)" value={money(sum.expense)} /><Kpi label="Forecast net (year)" value={money(sum.net)} tone={sum.net >= 0 ? "good" : "bad"} />
    </div>
    <div className="app-card" style={{ padding: 24, marginTop: 20 }}>
      <h2 style={{ margin: "0 0 12px", fontSize: 18, color: "var(--dark-blue)" }}>Saved scenarios</h2>
      {locked ? <p style={{ color: "var(--muted)" }}>Saving scenarios is available on paid plans. <Link href="/app/billing" style={{ color: "var(--green)", fontWeight: 700 }}>Upgrade</Link></p> : (
        <form onSubmit={save} style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
          <input className="field" style={{ flex: "1 1 200px", width: "auto" }} placeholder="Scenario name" value={name} onChange={(x) => setName(x.target.value)} required maxLength={80} />
          <button className="btn btn-primary">Save current drivers</button></form>)}
      {scn.map((s) => (<div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid var(--line)", gap: 12, flexWrap: "wrap" }}>
        <b>{s.name}</b><span style={{ color: "var(--muted)", fontSize: 14 }}>Revenue {s.revenue_growth}%/mo · Expenses {s.expense_change}%</span>
        <span style={{ display: "flex", gap: 6 }}><button className="btn btn-outline-d" onClick={() => { setG(s.revenue_growth); setE(s.expense_change); }}>Load</button><button aria-label="Delete scenario" className="btn btn-ghost" onClick={() => del(s.id)}><Trash2 size={16} /></button></span></div>))}
    </div>
  </>);
}
