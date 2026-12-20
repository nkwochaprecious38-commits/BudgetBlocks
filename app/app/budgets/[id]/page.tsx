"use client";
import { use, useRef, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { useBudgetData } from "@/components/app/useBudgetData";
import { Err, Head, Loading } from "@/components/app/ui";
import { LineRow, parseCsv, validate } from "@/lib/csv";
import { MONTH_LABELS, money, monthsOf } from "@/lib/finance";

export default function BudgetDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { budgets, userId } = useApp();
  const b = budgets.find((x) => x.id === id);
  const { lines, loading, error, reload, sb } = useBudgetData(id);
  const [f, setF] = useState({ type: "expense", category: "", month: "all", amount: "" });
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const file = useRef<HTMLInputElement>(null);
  if (!b) return budgets.length ? <p>Budget not found. <Link href="/app/budgets">Back</Link></p> : <Loading />;

  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg("");
    const amt = Number(f.amount); if (!(amt >= 0)) return setErr("Enter a valid amount.");
    const months = f.month === "all" ? monthsOf(b!.fiscal_year) : [`${b!.fiscal_year}-${f.month}`];
    const { error } = await sb.from("bbx_budget_lines").insert(months.map((m) => ({ budget_id: id, user_id: userId, type: f.type, category: f.category.trim(), month: `${m}-01`, amount: amt })));
    if (error) return setErr(error.message);
    setF({ ...f, category: "", amount: "" }); setMsg(`Added ${months.length} line(s).`); reload();
  }
  async function importCsv(file: File) {
    setErr(""); setMsg("");
    const { ok, errors } = validate(LineRow, parseCsv(await file.text()));
    if (errors.length) setErr(`${errors.length} invalid row(s). ${errors.slice(0, 3).join(" | ")}`);
    if (!ok.length) return;
    const { error } = await sb.from("bbx_budget_lines").insert(ok.map((r) => ({ budget_id: id, user_id: userId, type: r.type, category: r.category, month: `${r.month}-01`, amount: r.amount })));
    if (error) return setErr(error.message);
    setMsg(`Imported ${ok.length} line(s).`); reload();
  }
  async function del(lineId: string) { const { error } = await sb.from("bbx_budget_lines").delete().eq("id", lineId); if (error) setErr(error.message); else reload(); }

  const sorted = [...lines].sort((a, c) => a.category.localeCompare(c.category) || a.month.localeCompare(c.month));
  return (<>
    <Head title={b.name} sub={`Budget lines · FY${b.fiscal_year}`} action={<Link href="/app/budgets" className="btn btn-outline-d">All budgets</Link>} />
    <form onSubmit={add} className="app-card" style={{ padding: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
      <select className="field" style={{ width: "auto" }} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}><option value="revenue">Revenue</option><option value="expense">Expense</option></select>
      <input className="field" style={{ flex: "1 1 160px", width: "auto" }} placeholder="Category (e.g. Payroll)" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} required maxLength={80} />
      <select className="field" style={{ width: "auto" }} value={f.month} onChange={(e) => setF({ ...f, month: e.target.value })}><option value="all">Every month</option>{MONTH_LABELS.map((m, i) => <option key={m} value={String(i + 1).padStart(2, "0")}>{m}</option>)}</select>
      <input className="field" style={{ width: 140 }} type="number" min={0} step="0.01" placeholder="Amount" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} required />
      <button className="btn btn-primary">Add line</button>
      <button type="button" className="btn btn-outline-d" onClick={() => file.current?.click()}>Import CSV</button>
      <input ref={file} type="file" accept=".csv,text/csv" hidden onChange={(e) => { const x = e.target.files?.[0]; if (x) importCsv(x); e.target.value = ""; }} />
    </form>
    <p style={{ fontSize: 13, color: "var(--muted)" }}>CSV columns: month (YYYY-MM), type, category, amount. <a href="/templates/budget-template.csv" download style={{ color: "var(--green)", fontWeight: 700 }}>Download template</a></p>
    <Err msg={err || error} />{msg && <p role="status" style={{ color: "#0a7a4b" }}>{msg}</p>}
    <div className="app-card" style={{ marginTop: 12, overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
        <thead><tr className="th" style={{ textAlign: "left" }}><th style={{ padding: 14 }}>Category</th><th>Type</th><th>Month</th><th style={{ textAlign: "right" }}>Amount</th><th /></tr></thead>
        <tbody>{loading ? <tr><td colSpan={5} style={{ padding: 20 }}><Loading /></td></tr> : sorted.length === 0 ? <tr><td colSpan={5} style={{ padding: 20, color: "var(--muted)" }}>No lines yet. Add one above.</td></tr> : sorted.map((l) => (
          <tr key={l.id} style={{ borderTop: "1px solid var(--line)" }}><td style={{ padding: 12 }}>{l.category}</td><td>{l.type}</td><td>{l.month.slice(0, 7)}</td><td style={{ textAlign: "right" }}>{money(l.amount)}</td>
            <td style={{ textAlign: "right", paddingRight: 8 }}><button aria-label="Delete line" className="btn btn-ghost" onClick={() => del(l.id)}><Trash2 size={16} /></button></td></tr>))}</tbody>
      </table>
    </div>
  </>);
}
