"use client";
import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { useBudgetData } from "@/components/app/useBudgetData";
import { BudgetPicker, Err, Head, Loading, NoBudget } from "@/components/app/ui";
import { TxRow, parseCsv, validate } from "@/lib/csv";
import { money } from "@/lib/finance";

export default function Actuals() {
  const { selected, userId, loading: l0 } = useApp();
  const { txs, loading, error, reload, sb } = useBudgetData(selected?.id ?? null);
  const [f, setF] = useState({ type: "expense", category: "", date: new Date().toISOString().slice(0, 10), description: "", amount: "" });
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const file = useRef<HTMLInputElement>(null);
  if (l0) return <Loading />;
  if (!selected) return (<><Head title="Actuals" /><NoBudget /></>);
  const bid = selected.id;

  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg("");
    const { error } = await sb.from("bbx_transactions").insert({ budget_id: bid, user_id: userId, type: f.type, category: f.category.trim(), date: f.date, description: f.description.trim() || null, amount: Number(f.amount) });
    if (error) return setErr(error.message);
    setF({ ...f, category: "", description: "", amount: "" }); setMsg("Entry added."); reload();
  }
  async function importCsv(file: File) {
    setErr(""); setMsg("");
    const { ok, errors } = validate(TxRow, parseCsv(await file.text()));
    if (errors.length) setErr(`${errors.length} invalid row(s). ${errors.slice(0, 3).join(" | ")}`);
    if (!ok.length) return;
    // keep the original file in private storage (folder = user id) for traceability
    const up = await sb.storage.from("bbx-imports").upload(`${userId}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`, file, { contentType: "text/csv" });
    const { error } = await sb.from("bbx_transactions").insert(ok.map((r) => ({ budget_id: bid, user_id: userId, type: r.type, category: r.category, date: r.date, description: r.description || null, amount: r.amount })));
    if (error) return setErr(error.message);
    setMsg(`Imported ${ok.length} entries.${up.error ? " (Original file was not stored: " + up.error.message + ")" : ""}`); reload();
  }
  async function del(id: string) { const { error } = await sb.from("bbx_transactions").delete().eq("id", id); if (error) setErr(error.message); else reload(); }

  return (<>
    <Head title="Actuals" sub="Record what actually happened, one entry at a time or by CSV." action={<BudgetPicker />} />
    <form onSubmit={add} className="app-card" style={{ padding: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
      <select className="field" style={{ width: "auto" }} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}><option value="revenue">Revenue</option><option value="expense">Expense</option></select>
      <input className="field" style={{ flex: "1 1 150px", width: "auto" }} placeholder="Category" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} required maxLength={80} />
      <input className="field" style={{ width: 160 }} type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} required />
      <input className="field" style={{ flex: "1 1 160px", width: "auto" }} placeholder="Description (optional)" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} maxLength={300} />
      <input className="field" style={{ width: 140 }} type="number" min={0} step="0.01" placeholder="Amount" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} required />
      <button className="btn btn-primary">Add entry</button>
      <button type="button" className="btn btn-outline-d" onClick={() => file.current?.click()}>Import CSV</button>
      <input ref={file} type="file" accept=".csv,text/csv" hidden onChange={(e) => { const x = e.target.files?.[0]; if (x) importCsv(x); e.target.value = ""; }} />
    </form>
    <p style={{ fontSize: 13, color: "var(--muted)" }}>CSV columns: date (YYYY-MM-DD), type, category, description, amount. <a href="/templates/actuals-template.csv" download style={{ color: "var(--green)", fontWeight: 700 }}>Download template</a></p>
    <Err msg={err || error} />{msg && <p role="status" style={{ color: "#0a7a4b" }}>{msg}</p>}
    <div className="app-card" style={{ marginTop: 12, overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}>
        <thead><tr className="th" style={{ textAlign: "left" }}><th style={{ padding: 14 }}>Date</th><th>Category</th><th>Type</th><th>Description</th><th style={{ textAlign: "right" }}>Amount</th><th /></tr></thead>
        <tbody>{loading ? <tr><td colSpan={6} style={{ padding: 20 }}><Loading /></td></tr> : txs.length === 0 ? <tr><td colSpan={6} style={{ padding: 20, color: "var(--muted)" }}>No actuals yet.</td></tr> : txs.slice(0, 300).map((t) => (
          <tr key={t.id} style={{ borderTop: "1px solid var(--line)" }}><td style={{ padding: 12 }}>{t.date}</td><td>{t.category}</td><td>{t.type}</td><td style={{ color: "var(--muted)" }}>{t.description}</td><td style={{ textAlign: "right" }}>{money(t.amount)}</td>
            <td style={{ textAlign: "right", paddingRight: 8 }}><button aria-label="Delete entry" className="btn btn-ghost" onClick={() => del(t.id)}><Trash2 size={16} /></button></td></tr>))}</tbody>
      </table>
    </div>
  </>);
}
