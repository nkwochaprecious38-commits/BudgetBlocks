"use client";
import Link from "next/link";
import { useApp } from "./AppProvider";

export function Head({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (<div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", flexWrap: "wrap", marginBottom: 28 }}>
    <div><h1 style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.5, color: "var(--dark-blue)", margin: 0 }}>{title}</h1>{sub && <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>{sub}</p>}</div>{action}</div>);
}
export function BudgetPicker() {
  const { budgets, selectedId, select } = useApp();
  if (!budgets.length) return null;
  return (<select className="field" style={{ width: "auto", minWidth: 220 }} value={selectedId ?? ""} onChange={(e) => select(e.target.value)} aria-label="Budget">
    {budgets.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.fiscal_year})</option>)}</select>);
}
export function NoBudget() {
  const { loading } = useApp();
  if (loading) return <Loading />;
  return (<div className="app-card" style={{ padding: 40, textAlign: "center" }}>
    <h2 style={{ margin: "0 0 8px", fontSize: 22, color: "var(--dark-blue)" }}>Create your first budget</h2>
    <p style={{ color: "var(--muted)", margin: "0 0 20px" }}>Budgets hold your planned revenue and expenses by month. Everything else builds on one.</p>
    <Link href="/app/budgets" className="btn btn-primary">Create a budget</Link></div>);
}
export const Loading = () => <p style={{ color: "var(--muted)" }} role="status">Loading...</p>;
export const Err = ({ msg }: { msg: string }) => (msg ? <p role="alert" style={{ color: "#c0392b", fontSize: 14, margin: "8px 0" }}>{msg}</p> : null);
export function Kpi({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (<div className="app-card" style={{ padding: 20 }}><p className="th" style={{ margin: "0 0 8px" }}>{label}</p>
    <p style={{ margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: -0.5, color: tone === "good" ? "#0a7a4b" : tone === "bad" ? "#c0392b" : "var(--dark-blue)" }}>{value}</p></div>);
}
