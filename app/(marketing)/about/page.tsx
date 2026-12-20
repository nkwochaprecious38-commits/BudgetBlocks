import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "About" };
const VALUES = [["Act with urgency", "Planning questions do not wait for the next reporting cycle."], ["Build with joy", "Finance software should be a pleasure to use."], ["Keep it simple", "Clear inputs, clear outputs, no hidden logic."], ["Raise the bar", "Accuracy first, always."], ["Own the outcome", "We stand behind every number the platform shows."], ["Win together", "Finance and the business plan on the same page."], ["Obsess over the details", "A wrong sign or a missing month is a bug."], ["Champion the customer", "We build what finance teams ask for."]];
export default function About() {
  return (<>
    <section className="page-hero"><div className="glow" /><div className="center" style={{ position: "relative" }}>
      <h1 className="h-lg" style={{ maxWidth: 880, margin: "0 0 20px" }}>We are building the platform that makes finance decision-ready.</h1>
      <p style={{ color: "rgba(255,255,255,.75)", fontSize: 19, maxWidth: 680, margin: 0 }}>BudgetBlocks pairs a governed data layer with AI agents, so finance teams spend their time on decisions instead of reconciliations.</p></div></section>
    <section className="sec" style={{ background: "var(--white)" }}><div className="center">
      <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 36px" }}>Work where the business already works.</h2>
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        {[["One governed foundation", "Budgets, actuals and forecasts share one model."], ["Finance-grade AI", "Deterministic math, AI narration, full traceability."], ["Finance stays in control", "Agents propose. People decide."]].map(([t, d]) => <div className="pain" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div></div></section>
    <section className="sec" style={{ background: "var(--off-blue)" }}><div className="center">
      <h2 className="h-md" style={{ color: "var(--dark-blue)", margin: "0 0 36px" }}>Our values</h2>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>{VALUES.map(([t, d]) => <div className="use" key={t} style={{ flexDirection: "column", gap: 6 }}><b style={{ color: "var(--dark-blue)" }}>{t}</b><span style={{ color: "var(--muted)", fontSize: 14.5 }}>{d}</span></div>)}</div>
    </div></section>
    <section className="bookdemo" style={{ padding: "100px 0" }}><div className="center" style={{ position: "relative" }}>
      <h2 className="h-lg" style={{ margin: "0 auto 22px" }}>Ready to see it on your data?</h2>
      <Link href="/signup" className="btn btn-green">Get started</Link></div></section>
  </>);
}
